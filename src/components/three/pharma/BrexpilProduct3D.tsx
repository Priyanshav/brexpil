'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { TABLET_STRENGTHS } from '@/data/brexpil';
import {
  useInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
  WebGLFallback,
} from '@/components/ui/WebGLGuard';
import { SCIENTIFIC_BACKGROUNDS } from '../scientificPalette';
import {
  createBeveledTabletGeometry,
  createCartonFaceTexture,
  createFoilTexture,
} from './pharmaTextures';

function BlisterPackMesh({
  tabletGeo,
  foilTex,
  colorHex,
  borderHex,
}: {
  tabletGeo: THREE.BufferGeometry;
  foilTex: THREE.CanvasTexture | null;
  colorHex: string;
  borderHex: string;
}) {
  const tabletSlots = useMemo(() => {
    const slots: [number, number, number][] = [];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 5; col++) {
        slots.push([(col - 2) * 0.49, 0.055, (row - 0.5) * 0.56]);
      }
    }
    return slots;
  }, []);

  return (
    <group position={[0.1, -0.34, 0.92]} rotation={[0.28, -0.22, -0.06]}>
      {/* Metallic Foil Backing Sheet */}
      <mesh receiveShadow castShadow>
        <boxGeometry args={[2.76, 0.036, 1.38]} />
        <meshPhysicalMaterial
          color="#DCE8EE"
          map={foilTex ?? undefined}
          metalness={0.86}
          roughness={0.26}
          clearcoat={0.2}
        />
      </mesh>

      {/* Subtle strength stripe along blister edge */}
      <mesh position={[0, 0.019, 0.64]}>
        <boxGeometry args={[2.7, 0.004, 0.07]} />
        <meshStandardMaterial color={borderHex} roughness={0.35} />
      </mesh>

      {/* 10 Film-Coated Tablets inside Clear Thermoformed Blister Domes */}
      {tabletSlots.map((pos, idx) => (
        <group key={idx} position={pos}>
          {/* Sculpted film-coated tablet */}
          <mesh geometry={tabletGeo} scale={[0.56, 0.72, 0.56]} castShadow>
            <meshPhysicalMaterial
              color={colorHex}
              roughness={0.2}
              metalness={0.04}
              clearcoat={0.85}
              clearcoatRoughness={0.14}
            />
          </mesh>
          {/* Clear PVC thermoformed dome */}
          <mesh position={[0, 0.012, 0]} scale={[0.215, 0.095, 0.215]}>
            <sphereGeometry args={[1, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transmission={0.88}
              transparent
              opacity={0.42}
              roughness={0.08}
              ior={1.48}
              thickness={0.08}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BrexpilStudioAssembly({
  activeDose,
  onSelectDose,
  reduced,
}: {
  activeDose: string;
  onSelectDose: (dose: string) => void;
  reduced: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/brexpil-logo.png';
    img.onload = () => setLogoImg(img);
  }, []);

  const tabletGeo = useMemo(() => createBeveledTabletGeometry(0.36, 0.14), []);
  const foilTex = useMemo(() => createFoilTexture(), []);

  useEffect(() => {
    return () => {
      tabletGeo.dispose();
      foilTex?.dispose();
    };
  }, [tabletGeo, foilTex]);

  const activeTablet =
    TABLET_STRENGTHS.find((t) => t.dose === activeDose) ?? TABLET_STRENGTHS[3];

  const cartonTex = useMemo(
    () =>
      createCartonFaceTexture({
        dose: activeTablet.dose,
        bandColor: activeTablet.colorHex,
        packText: activeTablet.pack,
        logoImg,
      }),
    [activeTablet.dose, activeTablet.colorHex, activeTablet.pack, logoImg]
  );

  useEffect(() => {
    return () => {
      cartonTex?.dispose();
    };
  }, [cartonTex]);

  const cartonMaterials = useMemo(() => {
    const side = new THREE.MeshPhysicalMaterial({
      color: '#EAF2F5',
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.32,
    });
    const band = new THREE.MeshPhysicalMaterial({
      color: activeTablet.colorHex,
      roughness: 0.3,
      metalness: 0.04,
      clearcoat: 0.3,
    });
    const front = new THREE.MeshPhysicalMaterial({
      map: cartonTex ?? undefined,
      color: '#FFFFFF',
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.38,
      clearcoatRoughness: 0.22,
    });
    // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z (back)
    return [side, side, side, band, front, front];
  }, [cartonTex, activeTablet.colorHex]);

  useEffect(() => {
    return () => {
      cartonMaterials.forEach((m) => m.dispose());
    };
  }, [cartonMaterials]);

  useFrame((state) => {
    if (!groupRef.current || reduced) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.95) * 0.065;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      Math.sin(t * 0.35) * 0.14 + state.pointer.x * 0.18,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.06,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      {/* Realistic 3D Carton Box (Representative Preview) */}
      <mesh
        position={[-0.22, 0.42, -0.3]}
        rotation={[0.04, 0.22, 0]}
        material={cartonMaterials}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.35, 1.46, 0.72]} />
      </mesh>

      {/* Authentic 10-tablet Metallic Blister Pack */}
      <BlisterPackMesh
        tabletGeo={tabletGeo}
        foilTex={foilTex}
        colorHex={activeTablet.colorHex}
        borderHex={activeTablet.borderHex}
      />

      {/* Sculpted Floating Tablets arranged in a wide crescent behind/beside the carton so label stays unobstructed */}
      {TABLET_STRENGTHS.map((t, i) => {
        const arc = [
          [-2.25, 0.85, -0.65],
          [-2.05, -0.15, -0.3],
          [-1.55, 1.38, -1.05],
          [1.62, 1.32, -0.95],
          [2.08, 0.52, -0.55],
          [2.15, -0.32, -0.25],
        ] as [number, number, number][];
        const pos = arc[i % arc.length];
        const isSel = t.dose === activeDose;
        return (
          <mesh
            key={t.dose}
            geometry={tabletGeo}
            position={pos}
            rotation={[0.85 + i * 0.22, i * 0.65, 0.28 * (i % 2 === 0 ? 1 : -1)]}
            scale={isSel ? 0.92 : 0.6}
            castShadow
            onClick={(e) => {
              e.stopPropagation();
              onSelectDose(t.dose);
            }}
          >
            <meshPhysicalMaterial
              color={t.colorHex}
              roughness={0.18}
              metalness={0.05}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
              emissive={isSel ? t.borderHex : '#000000'}
              emissiveIntensity={isSel ? 0.28 : 0}
            />
          </mesh>
        );
      })}

      {/* Authentic product composition only — no distracting decorative spheres */}
    </group>
  );
}

export function BrexpilProduct3D({
  compact = false,
  showPosterToggle = true,
}: {
  compact?: boolean;
  showPosterToggle?: boolean;
}) {
  const [activeDose, setActiveDose] = useState('2 mg');
  const [showPoster, setShowPoster] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const webgl = useWebGLSupport();
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInViewport<HTMLDivElement>();

  const activeTablet =
    TABLET_STRENGTHS.find((t) => t.dose === activeDose) ?? TABLET_STRENGTHS[3];

  const zoom = (factor: number) => {
    const cam = controlsRef.current?.object;
    if (!cam) return;
    cam.position.multiplyScalar(factor);
    cam.position.clampLength(3.2, 8.6);
    controlsRef.current?.update();
  };

  return (
    <div
      ref={ref}
      className="relative h-full w-full select-none"
      style={{ background: SCIENTIFIC_BACKGROUNDS.strength }}
    >
      {showPoster ? (
        <div className="flex h-full items-center justify-center bg-[#FAF9F6] p-4">
          <img
            src="/assets/brexpil-film-poster.jpg"
            alt="Authentic Brexpil 0.25 to 4 mg tablet packaging poster"
            className="max-h-full w-auto rounded-xl object-contain shadow-lg"
          />
        </div>
      ) : webgl ? (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0.35, 1.65, 6.05], fov: compact ? 38 : 36 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          frameloop={inView && !reduced ? 'always' : 'demand'}
        >
          {/* Independent Neutral Ivory Photographic Studio Lighting */}
          <Environment resolution={128} frames={1}>
            <Lightformer intensity={1.85} position={[4, 6, 4]} scale={[8, 6, 1]} color="#FFFFFF" />
            <Lightformer intensity={1.15} position={[-5, 3, 2]} scale={[6, 6, 1]} color="#FAF9F6" />
            <Lightformer intensity={0.75} position={[0, -3, -4]} scale={[8, 4, 1]} color="#EAE7DF" />
          </Environment>

          <hemisphereLight args={['#FFFFFF', '#E5E1D8', 0.78]} />
          <directionalLight
            position={[4.5, 6.5, 4.5]}
            intensity={1.28}
            color="#FFFDF9"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-4.5, 2, -3]} intensity={0.48} color="#F2EFE8" />

          <BrexpilStudioAssembly
            activeDose={activeDose}
            onSelectDose={setActiveDose}
            reduced={reduced}
          />

          <ContactShadows
            position={[0, -0.88, 0]}
            opacity={0.24}
            scale={9}
            blur={2.8}
            far={3.5}
            color="#3D3832"
          />

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            enableZoom={!compact}
            minDistance={3.2}
            maxDistance={8.6}
            autoRotate={inView && !reduced}
            autoRotateSpeed={0.35}
          />
        </Canvas>
      ) : (
        <WebGLFallback
          title="Brexpil™ 3D Tablet & Blister Viewer"
          subtitle="Toggle 'Official Poster' to inspect authentic packaging photography."
        />
      )}

      {/* Top Integrity Pill + Official Poster Switch */}
      <div className="absolute left-3 right-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-lg border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] px-2.5 py-1 text-[10px] font-medium text-[var(--accent-champagne)] shadow-sm">
          {showPoster
            ? 'Official Brexpil™ Packaging Poster'
            : '3D Representation · Film-Coated Tablets & Blister'}
        </span>

        <div className="flex items-center gap-1.5">
          {!showPoster && webgl && !compact && (
            <>
              <button
                type="button"
                onClick={() => zoom(0.84)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] text-[var(--text-primary)] shadow-sm hover:border-[var(--border-strong)]"
                aria-label="Zoom in product viewer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => zoom(1.18)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] text-[var(--text-primary)] shadow-sm hover:border-[var(--border-strong)]"
                aria-label="Zoom out product viewer"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => controlsRef.current?.reset()}
                className="flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-2.5 text-[10px] font-medium text-[var(--text-primary)] shadow-sm hover:border-[var(--border-strong)]"
                aria-label="Reset camera"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </>
          )}
          {showPosterToggle && (
            <button
              type="button"
              onClick={() => setShowPoster((v) => !v)}
              className="cursor-pointer rounded-lg border border-[var(--accent-primary)] bg-[var(--bg-surface-strong)] px-3 py-1 text-[10px] font-semibold text-[var(--accent-primary)] shadow-sm transition hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]"
            >
              {showPoster ? '3D Viewer' : 'Official Poster'}
            </button>
          )}
        </div>
      </div>

      {/* Bottom Interactive Strength Selector — clean single-row layout */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-col gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 py-2.5 shadow-sm">
        <div className="no-scrollbar flex items-center justify-start gap-1 overflow-x-auto sm:justify-center">
          {TABLET_STRENGTHS.map((t) => (
            <button
              key={t.dose}
              type="button"
              onClick={() => setActiveDose(t.dose)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1 text-[10px] font-semibold transition ${
                activeDose === t.dose
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                  : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full border border-black/20"
                style={{ backgroundColor: t.colorHex }}
              />
              {t.dose}
            </button>
          ))}
        </div>
        <p className="font-clinical text-center text-[10px] text-[var(--text-muted)]">
          <strong className="text-[var(--text-primary)]">{activeTablet.dose}</strong> ·{' '}
          {activeTablet.colorName} · <span className="whitespace-nowrap">{activeTablet.pack}</span>
        </p>
      </div>
    </div>
  );
}
