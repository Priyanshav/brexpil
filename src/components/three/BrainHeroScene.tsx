'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useInViewport, usePrefersReducedMotion, useWebGLSupport, WebGLFallback } from '@/components/ui/WebGLGuard';
import {
  BRAIN_ANATOMY_COLORS,
  BRAIN_REGION_COLORS,
  SCIENTIFIC_BACKGROUNDS,
} from './scientificPalette';

export type BrainRegion = {
  id: string;
  name: string;
  pathway: string;
  role: string;
  position: [number, number, number];
  highlightCenter: [number, number, number];
  color: string;
};

export const BRAIN_REGIONS: BrainRegion[] = [
  {
    id: 'mesocortical',
    name: 'Prefrontal Cortex',
    pathway: 'Mesocortical Pathway',
    role: 'Educational focus: Executive function, affect, motivation, and negative/cognitive domains.',
    position: [-0.46, 0.52, 1.5],
    highlightCenter: [-0.36, 0.45, 1.24],
    color: BRAIN_REGION_COLORS.mesocortical, // Muted ochre
  },
  {
    id: 'mesolimbic',
    name: 'Limbic Core',
    pathway: 'Mesolimbic Pathway',
    role: 'Educational focus: Salience processing and emotional regulation linked to positive symptoms.',
    position: [0.68, 0.08, 0.58],
    highlightCenter: [0.46, 0.06, 0.4],
    color: BRAIN_REGION_COLORS.mesolimbic, // Muted coral
  },
  {
    id: 'nigrostriatal',
    name: 'Motor / Striatal Tract',
    pathway: 'Nigrostriatal Pathway',
    role: 'Educational focus: Extrapyramidal motor coordination and movement stability.',
    position: [0.76, 0.48, -0.36],
    highlightCenter: [0.56, 0.4, -0.32],
    color: BRAIN_REGION_COLORS.nigrostriatal, // Muted teal
  },
  {
    id: 'tuberoinfundibular',
    name: 'Pituitary Axis',
    pathway: 'Tuberoinfundibular Pathway',
    role: 'Educational focus: Neuroendocrine prolactin regulation beneath the ventral hypothalamus.',
    position: [0.0, -0.82, 0.2],
    highlightCenter: [0.0, -0.65, 0.15],
    color: BRAIN_REGION_COLORS.tuberoinfundibular, // Muted lavender
  },
];

// Anatomically inspired soft peach-pink cerebral hemisphere with richer gyri & sulci depth
function buildHemisphereGeometry(side: -1 | 1, activeRegion: BrainRegion | null) {
  const geo = new THREE.SphereGeometry(1, 64, 52);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);

  const cBase = new THREE.Color(BRAIN_ANATOMY_COLORS.cortex);
  const cRidge = new THREE.Color(BRAIN_ANATOMY_COLORS.gyri);
  const cDeep = new THREE.Color(BRAIN_ANATOMY_COLORS.sulci);
  const cHot = new THREE.Color(activeRegion?.color ?? BRAIN_REGION_COLORS.mesocortical);
  const tmp = new THREE.Color();

  const v = new THREE.Vector3();
  const hotPos = activeRegion
    ? new THREE.Vector3(...activeRegion.highlightCenter)
    : new THREE.Vector3(0.45, 0.45, 1.1);

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    v.x *= 0.88;
    v.y *= 1.04;
    v.z *= 1.52;

    if (v.x * side < 0) v.x *= 0.16;

    const pole = Math.abs(v.z) / 1.52;
    v.x *= 1 - pole * 0.15;
    v.y *= 1 - pole * 0.11;

    if (v.y < 0.05 && v.z > -0.6 && v.z < 0.9 && v.x * side > 0.2) {
      v.x += side * 0.15 * Math.exp(-Math.pow((v.z - 0.15) * 1.6, 2));
      v.y -= 0.09 * Math.exp(-Math.pow((v.z - 0.15) * 1.5, 2));
    }

    // Sharper multi-frequency cortical gyri & deeper sulci valleys for medical realism
    const f1 = Math.sin(v.x * 7.6 + v.z * 5.4);
    const f2 = Math.cos(v.y * 8.8 - v.z * 6.8);
    const f3 = Math.sin((v.x + v.y + v.z) * 12.2);
    const fold = f1 * 0.048 + f2 * 0.042 + f3 * 0.026;

    const radialLen = v.length() || 1;
    v.addScaledVector(v.clone().divideScalar(radialLen), fold);
    v.x += side * 0.16; // Anatomically narrow longitudinal fissure

    pos.setXYZ(i, v.x, v.y, v.z);

    // Rich anatomical shading: deeper rosy-brown in sulci, warm peach-pink on gyri crowns
    const ridgeMix = THREE.MathUtils.clamp((fold + 0.085) / 0.17, 0, 1);
    const smoothMix = ridgeMix * ridgeMix * (3 - 2 * ridgeMix);
    tmp.copy(cDeep).lerp(cBase, Math.min(1, smoothMix * 1.18)).lerp(cRidge, Math.max(0, smoothMix - 0.35) * 1.25);

    // Accessible distinct region highlight
    const dist = v.distanceTo(hotPos);
    if (dist < 0.96) {
      const heat = Math.pow(1 - dist / 0.96, 1.7);
      tmp.lerp(cHot, heat * 0.8);
    }

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

// Striated cerebellum texture
function buildCerebellumGeometry() {
  const geo = new THREE.SphereGeometry(0.72, 36, 28);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const folia = Math.sin(y * 34 + z * 8) * 0.018;
    pos.setXYZ(i, x * (1 + folia), y, z * (1 + folia));
  }
  geo.computeVertexNormals();
  return geo;
}

function BrainMesh({
  selected,
  onSelect,
  showHotspots,
  reduced,
  viewMode,
}: {
  selected: BrainRegion;
  onSelect: (r: BrainRegion) => void;
  showHotspots: boolean;
  reduced: boolean;
  viewMode: 'cortical' | 'particles';
}) {
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  const leftGeo = useMemo(() => buildHemisphereGeometry(-1, selected), [selected]);
  const rightGeo = useMemo(() => buildHemisphereGeometry(1, selected), [selected]);
  const cerebellumGeo = useMemo(() => buildCerebellumGeometry(), []);

  const cloudGeo = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    let seed = 907;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 0.72 + rand() * 0.34;
      let x = Math.sin(phi) * Math.cos(theta) * 0.88 * r;
      if (x * side < 0) x *= 0.15;
      x += side * 0.16;
      const y = Math.sin(phi) * Math.sin(theta) * 1.06 * r;
      const z = Math.cos(phi) * 1.56 * r;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current || reduced) return;
    groupRef.current.rotation.y += delta * 0.1;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.05;
    if (haloRef.current) haloRef.current.rotation.z -= delta * 0.03;
  });

  return (
    <group ref={groupRef}>
      {/* Left Hemisphere — soft satin biological tissue */}
      <mesh geometry={leftGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          vertexColors
          roughness={viewMode === 'particles' ? 0.65 : 0.6}
          metalness={0.01}
          transparent
          opacity={viewMode === 'particles' ? 0.28 : 0.99}
          clearcoat={0.14}
          clearcoatRoughness={0.62}
        />
      </mesh>

      {/* Right Hemisphere */}
      <mesh geometry={rightGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          vertexColors
          roughness={viewMode === 'particles' ? 0.65 : 0.6}
          metalness={0.01}
          transparent
          opacity={viewMode === 'particles' ? 0.28 : 0.99}
          clearcoat={0.14}
          clearcoatRoughness={0.62}
        />
      </mesh>

      {/* Striated Cerebellum */}
      <mesh
        geometry={cerebellumGeo}
        position={[0, -0.78, -0.96]}
        scale={[0.92, 0.48, 0.52]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={BRAIN_ANATOMY_COLORS.cerebellum}
          roughness={0.68}
          metalness={0.01}
          transparent
          opacity={viewMode === 'particles' ? 0.34 : 0.98}
        />
      </mesh>

      {/* Brainstem */}
      <mesh position={[0, -1.22, -0.45]} rotation={[0.35, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.16, 1.05, 22]} />
        <meshStandardMaterial
          color={BRAIN_ANATOMY_COLORS.brainstem}
          roughness={0.68}
          metalness={0.01}
          transparent
          opacity={viewMode === 'particles' ? 0.34 : 0.97}
        />
      </mesh>

      {/* Subtle Neural Network Matrix (visible in Neural Matrix mode) */}
      <points geometry={cloudGeo}>
        <pointsMaterial
          color={viewMode === 'particles' ? '#3F8C8F' : '#8A78B8'}
          size={viewMode === 'particles' ? 0.044 : 0.018}
          transparent
          opacity={viewMode === 'particles' ? 0.72 : 0.12}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Subtle anatomical orientation ring */}
      <mesh ref={haloRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <ringGeometry args={[2.32, 2.336, 72]} />
        <meshBasicMaterial
          color={BRAIN_ANATOMY_COLORS.ring}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Clickable Anatomical Hotspots */}
      {showHotspots &&
        BRAIN_REGIONS.map((region) => {
          const isActive = region.id === selected.id;
          return (
            <group key={region.id} position={region.position}>
              <mesh onClick={() => onSelect(region)}>
                <sphereGeometry args={[isActive ? 0.115 : 0.082, 18, 18]} />
                <meshStandardMaterial
                  color={region.color}
                  roughness={0.38}
                  metalness={0.06}
                />
              </mesh>
              <mesh>
                <ringGeometry args={[0.135, 0.172, 28]} />
                <meshBasicMaterial
                  color={region.color}
                  transparent
                  opacity={isActive ? 0.9 : 0.45}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          );
        })}
    </group>
  );
}

export function BrainHeroScene({
  interactive = true,
  compact = false,
  externalRegion,
  onRegionChange,
}: {
  interactive?: boolean;
  compact?: boolean;
  externalRegion?: BrainRegion;
  onRegionChange?: (r: BrainRegion) => void;
}) {
  const [internalRegion, setInternalRegion] = useState<BrainRegion>(BRAIN_REGIONS[0]);
  const [viewMode, setViewMode] = useState<'cortical' | 'particles'>('cortical');
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const webgl = useWebGLSupport();
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInViewport<HTMLDivElement>();

  const selected = externalRegion ?? internalRegion;
  const handleSelect = (r: BrainRegion) => {
    setInternalRegion(r);
    onRegionChange?.(r);
  };

  const resetView = () => controlsRef.current?.reset();

  const zoom = (factor: number) => {
    const cam = controlsRef.current?.object;
    if (!cam) return;
    cam.position.multiplyScalar(factor);
    cam.position.clampLength(3.6, 8.8);
    controlsRef.current?.update();
  };

  return (
    <div
      ref={ref}
      className="relative h-full w-full select-none"
      style={{ background: SCIENTIFIC_BACKGROUNDS.brain }}
    >
      {webgl ? (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [3.2, 1.35, 4.45], fov: compact ? 40 : 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          frameloop={inView && !reduced ? 'always' : 'demand'}
        >
          {/* Independent Warm Clinical Ivory Studio Lighting */}
          <Environment resolution={128} frames={1}>
            <Lightformer intensity={1.35} position={[4, 6, 4]} scale={[8, 6, 1]} color="#FFFFFF" />
            <Lightformer intensity={0.9} position={[-5, 3, 2]} scale={[6, 6, 1]} color="#FAF5F0" />
            <Lightformer intensity={0.6} position={[0, -4, -3]} scale={[10, 5, 1]} color="#EFE7E0" />
          </Environment>

          <hemisphereLight args={['#FFFDFB', '#DECFC6', 0.85]} />
          <directionalLight
            position={[4.5, 6.5, 4.5]}
            intensity={1.18}
            color="#FFFBF5"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-4.5, 1.5, -3]} intensity={0.45} color="#F2E4DE" />

          <BrainMesh
            selected={selected}
            onSelect={handleSelect}
            showHotspots={interactive}
            reduced={reduced}
            viewMode={viewMode}
          />

          <ContactShadows
            position={[0, -1.78, 0]}
            opacity={0.22}
            scale={7}
            blur={2.8}
            far={3.8}
            color={BRAIN_ANATOMY_COLORS.shadow}
          />

          {interactive && (
            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              enableZoom={!compact}
              minDistance={3.6}
              maxDistance={8.5}
              autoRotate={inView && !reduced}
              autoRotateSpeed={0.28}
            />
          )}
        </Canvas>
      ) : (
        <WebGLFallback
          title="Interactive 3D Brain Atlas"
          subtitle="WebGL is unavailable on this device. Use the pathway selector below to explore cortical domains."
        />
      )}

      {interactive && webgl && (
        <div className="pointer-events-auto absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex rounded-lg border border-[#E2DAD3] bg-white/95 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('cortical')}
              className={`cursor-pointer rounded-md px-3 py-1 text-[11px] font-semibold transition ${
                viewMode === 'cortical'
                  ? 'bg-[#5A4640] text-white'
                  : 'text-[#5C4E49] hover:text-[#2F2623]'
              }`}
            >
              Cortical Surface
            </button>
            <button
              type="button"
              onClick={() => setViewMode('particles')}
              className={`cursor-pointer rounded-md px-3 py-1 text-[11px] font-semibold transition ${
                viewMode === 'particles'
                  ? 'bg-[#3F8C8F] text-white'
                  : 'text-[#5C4E49] hover:text-[#2F2623]'
              }`}
            >
              Neural Matrix
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {!compact && (
              <>
                <button
                  type="button"
                  onClick={() => zoom(0.84)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2DAD3] bg-white/95 text-[#3A302C] shadow-sm hover:border-[#B8A99A]"
                  aria-label="Zoom in brain model"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => zoom(1.18)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2DAD3] bg-white/95 text-[#3A302C] shadow-sm hover:border-[#B8A99A]"
                  aria-label="Zoom out brain model"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={resetView}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2DAD3] bg-white/95 px-3 text-[11px] font-medium text-[#3A302C] shadow-sm hover:border-[#B8A99A]"
              aria-label="Reset camera view"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
