'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useInViewport, usePrefersReducedMotion, useWebGLSupport, WebGLFallback } from '@/components/ui/WebGLGuard';

function NeuralField({ reduced, lightMode }: { reduced: boolean; lightMode?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { nodes, edgePositions, edges } = useMemo(() => {
    const count = 42;
    const pts: THREE.Vector3[] = [];
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const r = 2.8 + rand() * 5.0;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta) * 1.45,
          r * Math.sin(phi) * Math.sin(theta) * 0.9,
          (rand() - 0.5) * 4.5 - 1.5
        )
      );
    }

    const posArr: number[] = [];
    const edgeList: [THREE.Vector3, THREE.Vector3, number][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = pts[i].distanceTo(pts[j]);
        if (d < 3.45) {
          posArr.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          if (edgeList.length < 28) {
            edgeList.push([pts[i], pts[j], rand()]);
          }
        }
      }
    }

    return {
      nodes: pts,
      edgePositions: new Float32Array(posArr),
      edges: edgeList,
    };
  }, []);

  const nodeGeo = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3);
    nodes.forEach((p, idx) => {
      arr[idx * 3] = p.x;
      arr[idx * 3 + 1] = p.y;
      arr[idx * 3 + 2] = p.z;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [nodes]);

  const edgeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(edgePositions, 3));
    return g;
  }, [edgePositions]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!reduced) {
      groupRef.current.rotation.y += delta * 0.022;
      const targetX = state.pointer.y * 0.1;
      const targetY = state.pointer.x * 0.12;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetY, 0.035);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetX, 0.035);
    }

    if (pulseRef.current && !reduced) {
      const t = state.clock.elapsedTime;
      edges.forEach(([a, b, offset], i) => {
        const progress = (t * (0.2 + (i % 5) * 0.035) + offset) % 1;
        dummy.position.lerpVectors(a, b, progress);
        const s = Math.sin(progress * Math.PI) * 0.06 + 0.014;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        pulseRef.current!.setMatrixAt(i, dummy.matrix);
      });
      pulseRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const primaryColor = lightMode ? '#285346' : '#416B55';
  const lineColor = lightMode ? '#9BB2A6' : '#A3BFA0';
  const pulseColor = lightMode ? '#7C9D8E' : '#315441';

  return (
    <group ref={groupRef}>
      <points geometry={nodeGeo}>
        <pointsMaterial
          color={primaryColor}
          size={0.11}
          transparent
          opacity={lightMode ? 0.34 : 0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial
          color={lineColor}
          transparent
          opacity={lightMode ? 0.24 : 0.2}
          depthWrite={false}
        />
      </lineSegments>
      <instancedMesh ref={pulseRef} args={[undefined, undefined, edges.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={pulseColor}
          transparent
          opacity={lightMode ? 0.68 : 0.8}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

export function NeuralNetworkBg({
  className = '',
  lightMode = true,
}: {
  className?: string;
  lightMode?: boolean;
}) {
  const webgl = useWebGLSupport();
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInViewport<HTMLDivElement>();

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {webgl ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 9.5], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          frameloop={inView && !reduced ? 'always' : 'demand'}
        >
          <NeuralField reduced={reduced} lightMode={lightMode} />
        </Canvas>
      ) : (
        <div className="h-full w-full opacity-50">
          <WebGLFallback title="" subtitle="" />
        </div>
      )}
    </div>
  );
}
