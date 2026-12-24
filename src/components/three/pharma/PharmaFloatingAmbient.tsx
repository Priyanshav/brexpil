'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppState } from '@/components/providers/AppStateProvider';
import {
  useInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from '@/components/ui/WebGLGuard';
import { createBeveledTabletGeometry } from './pharmaTextures';

/**
 * Translucent decorative pharmaceutical capsule containing softly drifting particles.
 * IMPORTANT: Strictly used as a decorative illustration — Brexpil™ is supplied as tablets.
 */
function GlassCapsule({
  position,
  rotation,
  scale = 1,
  tint = '#86A99A',
  reduced,
  phase,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
  tint?: string;
  reduced: boolean;
  phase: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const beads = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => [
        Math.sin(i * 2.4 + phase) * 0.14,
        Math.cos(i * 1.9 + phase) * 0.34,
        Math.cos(i * 3.1 + phase) * 0.12,
      ]) as [number, number, number][],
    [phase]
  );

  useFrame((state) => {
    if (!ref.current || reduced) return;
    const t = state.clock.elapsedTime + phase;
    ref.current.position.y = position[1] + Math.sin(t * 0.7) * 0.18;
    ref.current.rotation.y = rotation[1] + t * 0.22;
    ref.current.rotation.z = rotation[2] + Math.sin(t * 0.45) * 0.12;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {/* Upper glossy tinted cap */}
      <mesh position={[0, 0.26, 0]}>
        <capsuleGeometry args={[0.25, 0.32, 12, 24]} />
        <meshPhysicalMaterial
          color={tint}
          roughness={0.14}
          metalness={0.05}
          clearcoat={1}
          transmission={0.55}
          transparent
          opacity={0.72}
        />
      </mesh>
      {/* Lower crystal clear half shell */}
      <mesh position={[0, -0.26, 0]}>
        <capsuleGeometry args={[0.242, 0.3, 12, 24]} />
        <meshPhysicalMaterial
          color="#F2F4F0"
          roughness={0.14}
          metalness={0.02}
          clearcoat={0.85}
          transmission={0.82}
          transparent
          opacity={0.38}
          ior={1.45}
          depthWrite={false}
        />
      </mesh>
      {/* Micro particles suspended inside clear half */}
      {beads.map((b, i) => (
        <mesh key={i} position={[b[0], b[1] * 0.55 - 0.16, b[2]]}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#C3A579' : '#174C43'}
            roughness={0.32}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingPharmaField({
  variant,
  reduced,
}: {
  variant: 'gate' | 'capsules';
  reduced: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const tabletGeo = useMemo(() => createBeveledTabletGeometry(0.32, 0.12), []);

  useEffect(() => () => tabletGeo.dispose(), [tabletGeo]);

  useFrame((state) => {
    if (!groupRef.current || reduced) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.12,
      0.03
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      state.pointer.y * 0.14,
      0.03
    );
  });

  if (variant === 'gate') {
    return (
      <group ref={groupRef}>
        {/* Flanking low-distraction translucent decorative capsules */}
        <GlassCapsule
          position={[-4.6, 0.9, -2.4]}
          rotation={[0.3, 0.5, 0.45]}
          scale={0.85}
          tint="#86A99A"
          reduced={reduced}
          phase={0.4}
        />
        <GlassCapsule
          position={[4.5, -0.75, -2.2]}
          rotation={[-0.25, -0.4, -0.5]}
          scale={0.78}
          tint="#174C43"
          reduced={reduced}
          phase={2.1}
        />
        {/* Subtle floating beveled film-coated tablets (matching actual Brexpil color codes) */}
        {[
          { p: [-3.9, -1.5, -1.8] as [number, number, number], r: [0.9, 0.4, 0.2] as [number, number, number], c: '#DDD1EE' },
          { p: [3.8, 1.55, -2.1] as [number, number, number], r: [0.7, -0.5, 0.4] as [number, number, number], c: '#BFE4CA' },
          { p: [-2.8, 2.2, -3.2] as [number, number, number], r: [1.1, 0.2, -0.3] as [number, number, number], c: '#F7D2B0' },
          { p: [2.7, -1.9, -2.9] as [number, number, number], r: [0.8, 0.7, 0.2] as [number, number, number], c: '#F6E8A6' },
        ].map((item, i) => (
          <mesh
            key={i}
            geometry={tabletGeo}
            position={item.p}
            rotation={item.r}
            scale={0.72}
          >
            <meshPhysicalMaterial
              color={item.c}
              roughness={0.24}
              clearcoat={0.75}
              transparent
              opacity={0.72}
            />
          </mesh>
        ))}
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <GlassCapsule
        position={[-4.2, 0.65, -2.2]}
        rotation={[0.25, 0.4, 0.52]}
        scale={0.95}
        tint="#86A99A"
        reduced={reduced}
        phase={0.9}
      />
      <GlassCapsule
        position={[4.3, -0.45, -2.4]}
        rotation={[-0.2, -0.5, -0.48]}
        scale={0.88}
        tint="#C3A579"
        reduced={reduced}
        phase={3.1}
      />
      <GlassCapsule
        position={[0.4, 2.1, -4.4]}
        rotation={[0.5, 0.2, 1.1]}
        scale={0.62}
        tint="#174C43"
        reduced={reduced}
        phase={4.4}
      />
      {/* Floating glossy tablets */}
      <mesh geometry={tabletGeo} position={[-2.9, -1.3, -2.4]} rotation={[1.0, 0.3, 0.2]} scale={0.68}>
        <meshPhysicalMaterial color="#BFE4CA" roughness={0.22} clearcoat={0.8} transparent opacity={0.68} />
      </mesh>
      <mesh geometry={tabletGeo} position={[2.8, 1.35, -2.8]} rotation={[0.7, -0.4, 0.3]} scale={0.62}>
        <meshPhysicalMaterial color="#F1C2D4" roughness={0.22} clearcoat={0.8} transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

export function PharmaFloatingAmbient({
  variant = 'capsules',
  className = '',
}: {
  variant?: 'gate' | 'capsules';
  className?: string;
}) {
  const webgl = useWebGLSupport();
  const reduced = usePrefersReducedMotion();
  const { theme } = useAppState();
  const isEucalyptus = theme === 'eucalyptus-green';
  const { ref, inView } = useInViewport<HTMLDivElement>();

  if (!webgl) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden opacity-75 ${className}`}
    >
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 7.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        frameloop={inView && !reduced ? 'always' : 'demand'}
      >
        <ambientLight intensity={0.8} color={isEucalyptus ? '#F6F9F3' : '#FFFFFF'} />
        <directionalLight position={[5, 6, 4]} intensity={1.15} color={isEucalyptus ? '#FAFBF8' : '#FFFFFF'} />
        <pointLight position={[-4, -1, 3]} intensity={0.55} color={isEucalyptus ? '#D2E2D4' : '#DDE5DF'} />
        <pointLight position={[4, 2, 2]} intensity={0.45} color={isEucalyptus ? '#A3BFA0' : '#ECF2EE'} />
        <FloatingPharmaField variant={variant} reduced={reduced} />
      </Canvas>
    </div>
  );
}
