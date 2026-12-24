'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useInViewport, useWebGLSupport, WebGLFallback } from '@/components/ui/WebGLGuard';
import { SCIENTIFIC_BACKGROUNDS, SYNAPSE_COLORS } from './scientificPalette';

const SYNAPSE_HOTSPOTS = [
  {
    id: 'presynaptic',
    label: 'Presynaptic Terminal',
    desc: 'Organic axon bulb housing synaptic vesicles that migrate to the active zone prior to exocytosis.',
    pos: [0.0, 1.5, 0.0] as [number, number, number],
  },
  {
    id: 'vesicles',
    label: 'Synaptic Vesicles',
    desc: 'Membrane-bound compartments carrying neurotransmitter molecules toward the presynaptic membrane.',
    pos: [-0.62, 1.32, 0.55] as [number, number, number],
  },
  {
    id: 'cleft',
    label: 'Synaptic Cleft',
    desc: 'Extracellular gap (~20–40 nm) where neurotransmitters diffuse from pre- to postsynaptic membranes.',
    pos: [1.15, 0.02, 0.28] as [number, number, number],
  },
  {
    id: 'receptors',
    label: 'Postsynaptic Receptors',
    desc: 'Transmembrane receptor proteins receiving diffusing chemical signals on the dendritic membrane.',
    pos: [-0.92, -0.82, 0.35] as [number, number, number],
  },
];

// Subtle organic membrane bump texture (no plastic flatness)
function createMembraneNoiseTexture(baseHex: string, spotHex: string): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 160; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 6 + rand() * 20;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, spotHex);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvasOrFallback(c));
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function canvasOrFallback(c: HTMLCanvasElement) {
  return c;
}

// Organic sculpted presynaptic axon bulb (Lathe profile with gentle active-zone flattening)
function createPresynapticGeometry() {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.78),
    new THREE.Vector2(0.65, -0.76),
    new THREE.Vector2(1.16, -0.62),
    new THREE.Vector2(1.38, -0.22),
    new THREE.Vector2(1.3, 0.25),
    new THREE.Vector2(0.95, 0.68),
    new THREE.Vector2(0.56, 1.08),
    new THREE.Vector2(0.42, 1.62),
    new THREE.Vector2(0.36, 2.02),
  ];
  const geo = new THREE.LatheGeometry(pts, 48);
  // Subtle organic radial wobble
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const wob = 1 + Math.sin(x * 3.1 + y * 2.2) * 0.032 + Math.cos(z * 2.8 - y * 2.0) * 0.028;
    pos.setXYZ(i, x * wob, y, z * wob);
  }
  geo.computeVertexNormals();
  return geo;
}

// Organic sculpted postsynaptic dendritic cup receiving the axon terminal
function createPostsynapticGeometry() {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.14),
    new THREE.Vector2(0.62, 0.12),
    new THREE.Vector2(1.22, 0.22),
    new THREE.Vector2(1.62, 0.12),
    new THREE.Vector2(1.76, -0.22),
    new THREE.Vector2(1.52, -0.66),
    new THREE.Vector2(1.02, -1.0),
    new THREE.Vector2(0.62, -1.35),
    new THREE.Vector2(0.52, -1.78),
    new THREE.Vector2(0.0, -1.8),
  ];
  const geo = new THREE.LatheGeometry(pts, 48);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const wob = 1 + Math.sin(x * 2.6 - y * 2.1) * 0.025 + Math.cos(z * 2.9 + y * 1.7) * 0.022;
    pos.setXYZ(i, x * wob, y, z * wob);
  }
  geo.computeVertexNormals();
  return geo;
}

// Distinct Y-shaped / channel transmembrane receptor complex
function ReceptorProtein({ position, highlighted }: { position: [number, number, number]; highlighted: boolean }) {
  const color = highlighted ? SYNAPSE_COLORS.receptorHighlight : SYNAPSE_COLORS.receptor;
  return (
    <group position={position}>
      {/* Embedded membrane stalk */}
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.095, 0.125, 0.28, 16]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.04} />
      </mesh>
      {/* Left extracellular ligand-binding arm */}
      <mesh position={[-0.085, 0.14, 0]} rotation={[0, 0, 0.42]}>
        <capsuleGeometry args={[0.048, 0.18, 8, 14]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.04} />
      </mesh>
      {/* Right extracellular ligand-binding arm */}
      <mesh position={[0.085, 0.14, 0]} rotation={[0, 0, -0.42]}>
        <capsuleGeometry args={[0.048, 0.18, 8, 14]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.04} />
      </mesh>
    </group>
  );
}

function SynapseModel({
  playing,
  activeSpot,
  onSelectSpot,
}: {
  playing: boolean;
  activeSpot: string;
  onSelectSpot: (id: string) => void;
}) {
  const particleRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const timeRef = useRef(0);

  const preGeo = useMemo(() => createPresynapticGeometry(), []);
  const postGeo = useMemo(() => createPostsynapticGeometry(), []);
  const preTex = useMemo(
    () => createMembraneNoiseTexture(SYNAPSE_COLORS.presynaptic, 'rgba(255,255,255,0.22)'),
    []
  );
  const postTex = useMemo(
    () => createMembraneNoiseTexture(SYNAPSE_COLORS.postsynaptic, 'rgba(255,245,245,0.24)'),
    []
  );

  useEffect(() => {
    return () => {
      preGeo.dispose();
      postGeo.dispose();
      preTex?.dispose();
      postTex?.dispose();
    };
  }, [preGeo, postGeo, preTex, postTex]);

  const particles = useMemo(() => {
    const count = 48;
    return Array.from({ length: count }, (_, i) => ({
      x: Math.sin(i * 12.9898) * 0.9,
      z: Math.cos(i * 78.233) * 0.72,
      phase: (i / count) * 1.0,
      speed: 0.2 + (i % 6) * 0.032,
      drift: (i % 2 === 0 ? 1 : -1) * 0.08,
    }));
  }, []);

  useFrame((_, delta) => {
    if (playing) timeRef.current += delta;
    if (!particleRef.current) return;
    particles.forEach((p, idx) => {
      const progress = (timeRef.current * p.speed + p.phase) % 1;
      const spread = 0.55 + progress * 0.9;
      const x = p.x * spread + Math.sin(progress * Math.PI * 2 + idx) * p.drift;
      const z = p.z * spread;
      const y = THREE.MathUtils.lerp(0.6, -0.58, progress);
      dummy.position.set(x, y, z);
      const scale = Math.sin(progress * Math.PI) * 0.068 + 0.032;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      particleRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    particleRef.current.instanceMatrix.needsUpdate = true;
  });

  const vesicleCoords: [number, number, number, number][] = [
    [-0.58, 1.32, 0.35, 0.2],
    [0.52, 1.26, -0.25, 0.18],
    [-0.08, 1.04, 0.22, 0.17],
    [0.18, 1.56, -0.32, 0.19],
    [-0.36, 1.68, -0.2, 0.16],
    [0.34, 1.02, 0.42, 0.15],
  ];

  const receptorCoords: [number, number, number][] = [
    [-1.08, -0.7, 0.16],
    [-0.54, -0.76, -0.22],
    [0.0, -0.78, 0.18],
    [0.54, -0.75, -0.18],
    [1.06, -0.68, 0.22],
    [-0.32, -0.76, 0.48],
    [0.36, -0.75, 0.44],
  ];

  return (
    <group position={[0, -0.05, 0]}>
      {/* Organic Presynaptic Axon Terminal — soft matte/satin lavender with subtle translucency */}
      <mesh geometry={preGeo} position={[0, 1.36, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#FFFFFF"
          map={preTex ?? undefined}
          roughness={0.62}
          metalness={0.02}
          transparent
          opacity={0.78}
          clearcoat={0.12}
          clearcoatRoughness={0.58}
        />
      </mesh>

      {/* Synaptic Vesicles (#BFC5EA soft translucent sacs) */}
      {vesicleCoords.map(([x, y, z, r], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh>
            <sphereGeometry args={[r, 22, 22]} />
            <meshPhysicalMaterial
              color={SYNAPSE_COLORS.vesicle}
              roughness={0.45}
              metalness={0.02}
              transparent
              opacity={0.86}
            />
          </mesh>
          {/* Tiny packed neurotransmitter granules inside vesicle */}
          {[
            [0.05, 0.03, 0.03],
            [-0.05, -0.02, 0.04],
            [0.0, -0.04, -0.05],
          ].map((inner, j) => (
            <mesh key={j} position={inner as [number, number, number]}>
              <sphereGeometry args={[0.038, 10, 10]} />
              <meshStandardMaterial
                color={SYNAPSE_COLORS.neurotransmitter}
                roughness={0.52}
                metalness={0.02}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Diffusing Neurotransmitter Molecules (#F0B84D matte warm amber) */}
      <instancedMesh ref={particleRef} args={[undefined, undefined, particles.length]}>
        <sphereGeometry args={[1, 14, 14]} />
        <meshStandardMaterial
          color={SYNAPSE_COLORS.neurotransmitter}
          roughness={0.55}
          metalness={0.02}
        />
      </instancedMesh>

      {/* Organic Postsynaptic Dendritic Membrane (#E8A5A5 soft blush tissue) */}
      <mesh geometry={postGeo} position={[0, -0.92, 0]} receiveShadow castShadow>
        <meshPhysicalMaterial
          color="#FFFFFF"
          map={postTex ?? undefined}
          roughness={0.68}
          metalness={0.02}
          clearcoat={0.1}
          clearcoatRoughness={0.65}
        />
      </mesh>

      {/* Distinct Y-Shaped Postsynaptic Receptors (#529C99 muted teal) */}
      {receptorCoords.map((pos, idx) => (
        <ReceptorProtein
          key={idx}
          position={pos}
          highlighted={activeSpot === 'receptors'}
        />
      ))}

      {/* Subtle clickable hotspot markers */}
      {SYNAPSE_HOTSPOTS.map((spot) => {
        const isSelected = activeSpot === spot.id;
        return (
          <group key={spot.id} position={spot.pos}>
            <mesh onClick={() => onSelectSpot(spot.id)}>
              <sphereGeometry args={[isSelected ? 0.115 : 0.08, 16, 16]} />
              <meshStandardMaterial
                color={isSelected ? '#3E7F7C' : '#6A5E8A'}
                roughness={0.42}
              />
            </mesh>
            <mesh>
              <ringGeometry args={[0.135, 0.165, 24]} />
              <meshBasicMaterial
                color={isSelected ? '#529C99' : '#9C89C9'}
                transparent
                opacity={isSelected ? 0.9 : 0.45}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function SynapseScene() {
  const [playing, setPlaying] = useState(true);
  const [activeSpot, setActiveSpot] = useState('cleft');
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const webgl = useWebGLSupport();
  const { ref, inView } = useInViewport<HTMLDivElement>();

  const activeHotspot = SYNAPSE_HOTSPOTS.find((s) => s.id === activeSpot) ?? SYNAPSE_HOTSPOTS[2];

  return (
    <div
      ref={ref}
      className="relative h-full w-full"
      style={{ background: SCIENTIFIC_BACKGROUNDS.synapse }}
    >
      {webgl ? (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0.35, 0.35, 8.6], fov: 39 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          frameloop={inView ? 'always' : 'demand'}
        >
          <Environment resolution={128} frames={1}>
            <Lightformer intensity={1.3} position={[4, 6, 4]} scale={[8, 6, 1]} color="#FFFFFF" />
            <Lightformer intensity={0.9} position={[-5, 2, 2]} scale={[6, 6, 1]} color="#F6F5FA" />
            <Lightformer intensity={0.6} position={[0, -4, -3]} scale={[8, 4, 1]} color="#ECE8F5" />
          </Environment>
          <hemisphereLight args={['#FFFFFF', '#E6DFED', 0.85]} />
          <directionalLight
            position={[4.5, 6.5, 5]}
            intensity={1.1}
            color="#FFFDFB"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-4.5, 1.5, -2.5]} intensity={0.42} color="#E9E5F5" />

          <SynapseModel playing={playing} activeSpot={activeSpot} onSelectSpot={setActiveSpot} />

          <ContactShadows
            position={[0, -2.75, 0]}
            opacity={0.22}
            scale={7}
            blur={2.8}
            far={4.2}
            color={SYNAPSE_COLORS.shadow}
          />

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={5.4}
            maxDistance={12.5}
          />
        </Canvas>
      ) : (
        <WebGLFallback
          title="Educational Synapse Visualization"
          subtitle="Interactive synaptic communication schematic. WebGL is unavailable."
        />
      )}

      {/* Clean Floating Hotspot Card */}
      <div className="pointer-events-none absolute right-3 top-3 hidden max-w-[235px] rounded-xl border border-[#DDD8EC] bg-white/95 p-3.5 text-left text-xs shadow-sm sm:block">
        <p className="font-display font-bold text-[#2F2A3E]">{activeHotspot.label}</p>
        <p className="mt-1 text-[11px] leading-relaxed text-[#57516A]">{activeHotspot.desc}</p>
      </div>

      {/* Educational disclaimer pill */}
      <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-[#DDD8EC] bg-white/92 px-3 py-1 text-[10px] font-medium text-[#544B6E] shadow-sm">
        Illustrative colors · General neurotransmission education
      </div>

      {/* Color Legend + Controls */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-2">
        <div className="no-scrollbar flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-lg border border-[#DDD8EC] bg-white/92 px-3 py-1.5 text-[10px] text-[#3F3A50] shadow-sm">
          {[
            { label: 'Presynaptic', c: SYNAPSE_COLORS.presynaptic },
            { label: 'Vesicles', c: SYNAPSE_COLORS.vesicle },
            { label: 'Neurotransmitters', c: SYNAPSE_COLORS.neurotransmitter },
            { label: 'Receptors', c: SYNAPSE_COLORS.receptor },
            { label: 'Postsynaptic', c: SYNAPSE_COLORS.postsynaptic },
          ].map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/10"
                style={{ backgroundColor: item.c }}
              />
              {item.label}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {SYNAPSE_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveSpot(spot.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[10px] font-semibold transition ${
                  activeSpot === spot.id
                    ? 'bg-[#529C99] text-white'
                    : 'border border-[#DDD8EC] bg-white/92 text-[#443E57] hover:border-[#9C89C9]'
                }`}
              >
                {spot.label.replace('Postsynaptic ', '').replace('Presynaptic ', '')}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex h-7 cursor-pointer items-center gap-1 rounded-lg bg-[#6D5CA0] px-3 text-[10px] font-semibold text-white hover:bg-[#5B4B8B]"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                controlsRef.current?.reset();
                setPlaying(true);
              }}
              className="flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-[#DDD8EC] bg-white/92 px-2.5 text-[10px] font-medium text-[#3F3A50] hover:border-[#9C89C9]"
              aria-label="Reset synapse view"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
