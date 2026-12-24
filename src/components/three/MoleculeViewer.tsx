'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Eye, EyeOff, Maximize, RotateCcw } from 'lucide-react';
import type { MoleculeAtom, MoleculeData } from '@/lib/types';
import { useInViewport, useWebGLSupport, WebGLFallback } from '@/components/ui/WebGLGuard';
import moleculeJson from '@/data/brexpiprazole-3d.json';
import {
  CPK_BOND_COLOR,
  CPK_COLORS,
  CPK_RADIUS,
  SCIENTIFIC_BACKGROUNDS,
} from './scientificPalette';

const MOLECULE_DATA = moleculeJson as MoleculeData;

const ELEMENT_NAMES: Record<string, string> = {
  C: 'Carbon (C)',
  H: 'Hydrogen (H)',
  N: 'Nitrogen (N)',
  O: 'Oxygen (O)',
  S: 'Sulfur (S)',
};

function BondCylinder({
  a,
  b,
  order,
}: {
  a: THREE.Vector3;
  b: THREE.Vector3;
  order: number;
}) {
  const { mid, len, quat } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const length = dir.length();
    const midpoint = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { mid: midpoint, len: length, quat: quaternion };
  }, [a, b]);

  const offsetDir = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(b, a).normalize();
    const ref = Math.abs(dir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    return new THREE.Vector3().crossVectors(dir, ref).normalize().multiplyScalar(0.088);
  }, [a, b]);

  if (order === 2) {
    return (
      <>
        <mesh position={mid.clone().add(offsetDir)} quaternion={quat}>
          <cylinderGeometry args={[0.044, 0.044, len, 14]} />
          <meshStandardMaterial color={CPK_BOND_COLOR} roughness={0.55} metalness={0.08} />
        </mesh>
        <mesh position={mid.clone().sub(offsetDir)} quaternion={quat}>
          <cylinderGeometry args={[0.044, 0.044, len, 14]} />
          <meshStandardMaterial color={CPK_BOND_COLOR} roughness={0.55} metalness={0.08} />
        </mesh>
      </>
    );
  }

  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[0.06, 0.06, len, 14]} />
      <meshStandardMaterial color={CPK_BOND_COLOR} roughness={0.55} metalness={0.08} />
    </mesh>
  );
}

/**
 * Computes exact bounding box of the verified PubChem conformer and dynamically fits
 * the camera distance to both viewport height AND width so zero atoms are ever clipped.
 */
function AutoFitCamera({
  bounds,
  fitTrigger,
  controlsRef,
}: {
  bounds: THREE.Box3;
  fitTrigger: number;
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const { camera, size } = useThree();

  const fit = useCallback(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const boxSize = new THREE.Vector3();
    const center = new THREE.Vector3();
    bounds.getSize(boxSize);
    bounds.getCenter(center);

    const vFov = THREE.MathUtils.degToRad(cam.fov);
    const aspect = Math.max(0.5, size.width / Math.max(1, size.height));
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);

    // Account for top pill badge and bottom legend padding
    const fitHeightDist = (boxSize.y * 0.55) / Math.tan(vFov / 2);
    const fitWidthDist = (boxSize.x * 0.55) / Math.tan(hFov / 2);
    const dist = Math.max(fitHeightDist, fitWidthDist) * 1.42 + boxSize.z * 0.6;

    cam.position.set(center.x + dist * 0.14, center.y + dist * 0.16, center.z + dist);
    cam.near = 0.1;
    cam.far = Math.max(60, dist * 5);
    cam.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.copy(center);
      controlsRef.current.minDistance = Math.max(2.6, dist * 0.35);
      controlsRef.current.maxDistance = dist * 2.4;
      controlsRef.current.update();
    }
  }, [camera, size.width, size.height, bounds, controlsRef]);

  useEffect(() => {
    fit();
  }, [fit, fitTrigger]);

  return null;
}

function MoleculeMesh({
  atoms,
  bonds,
  showH,
  selectedId,
  onSelect,
}: {
  atoms: (MoleculeAtom & { pos: THREE.Vector3 })[];
  bonds: { order: number; a?: MoleculeAtom & { pos: THREE.Vector3 }; b?: MoleculeAtom & { pos: THREE.Vector3 } }[];
  showH: boolean;
  selectedId: number | null;
  onSelect: (a: MoleculeAtom) => void;
}) {
  const visibleAtoms = showH ? atoms : atoms.filter((a) => a.element !== 'H');
  const visibleBonds = showH
    ? bonds
    : bonds.filter((b) => b.a!.element !== 'H' && b.b!.element !== 'H');

  return (
    <group>
      {visibleBonds.map((b, i) => (
        <BondCylinder key={i} a={b.a!.pos} b={b.b!.pos} order={b.order} />
      ))}
      {visibleAtoms.map((atom) => {
        const isSel = selectedId === atom.id;
        const baseColor = CPK_COLORS[atom.element] ?? '#4A4A4A';
        return (
          <group key={atom.id} position={atom.pos}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(atom);
              }}
            >
              <sphereGeometry args={[CPK_RADIUS[atom.element] ?? 0.21, 28, 28]} />
              <meshStandardMaterial
                color={baseColor}
                roughness={atom.element === 'H' ? 0.56 : 0.44}
                metalness={0.04}
                emissive={isSel ? '#3050F8' : '#000000'}
                emissiveIntensity={isSel ? 0.28 : 0}
              />
            </mesh>
            {isSel && (
              <mesh>
                <sphereGeometry args={[(CPK_RADIUS[atom.element] ?? 0.21) + 0.055, 20, 20]} />
                <meshBasicMaterial color="#3050F8" transparent opacity={0.22} wireframe />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function MoleculeViewer() {
  const [showH, setShowH] = useState(false);
  const [selectedAtom, setSelectedAtom] = useState<MoleculeAtom | null>(null);
  const [fitTrigger, setFitTrigger] = useState(0);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const webgl = useWebGLSupport();
  const { ref, inView } = useInViewport<HTMLDivElement>();

  // Preserve exact PubChem coordinates & bonds (only uniformly centered & scaled)
  const { centeredAtoms, bonds, bounds } = useMemo(() => {
    let cx = 0,
      cy = 0,
      cz = 0;
    MOLECULE_DATA.atoms.forEach((a) => {
      cx += a.x;
      cy += a.y;
      cz += a.z;
    });
    const n = MOLECULE_DATA.atoms.length || 1;
    cx /= n;
    cy /= n;
    cz /= n;

    const scale = 0.62;
    const mapped = MOLECULE_DATA.atoms.map((a) => ({
      ...a,
      pos: new THREE.Vector3((a.x - cx) * scale, (a.y - cy) * scale, (a.z - cz) * scale),
    }));
    const lookup = new Map(mapped.map((a) => [a.id, a]));
    const validBonds = MOLECULE_DATA.bonds
      .map((b) => ({
        ...b,
        a: lookup.get(b.from),
        b: lookup.get(b.to),
      }))
      .filter((b) => b.a && b.b);

    const box = new THREE.Box3();
    mapped.forEach((a) => box.expandByPoint(a.pos));
    box.expandByScalar(0.38);

    return { centeredAtoms: mapped, bonds: validBonds, bounds: box };
  }, []);

  return (
    <div
      ref={ref}
      className="relative h-full w-full"
      style={{ background: SCIENTIFIC_BACKGROUNDS.molecule }}
    >
      {webgl ? (
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 1.5, 13], fov: 36 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          frameloop={inView ? 'always' : 'demand'}
        >
          <Environment resolution={128} frames={1}>
            <Lightformer intensity={1.35} position={[5, 6, 4]} scale={[8, 6, 1]} color="#FFFFFF" />
            <Lightformer intensity={0.9} position={[-5, 2, 2]} scale={[6, 6, 1]} color="#F1F3F5" />
            <Lightformer intensity={0.55} position={[0, -5, -2]} scale={[10, 5, 1]} color="#E5E7EB" />
          </Environment>
          <hemisphereLight args={['#FFFFFF', '#D9DDE2', 0.85]} />
          <directionalLight position={[6, 8, 7]} intensity={1.1} color="#FFFFFF" />
          <directionalLight position={[-6, -3, -4]} intensity={0.45} color="#E5E7EB" />

          <AutoFitCamera bounds={bounds} fitTrigger={fitTrigger} controlsRef={controlsRef} />

          <MoleculeMesh
            atoms={centeredAtoms}
            bonds={bonds}
            showH={showH}
            selectedId={selectedAtom?.id ?? null}
            onSelect={setSelectedAtom}
          />
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            autoRotate={inView}
            autoRotateSpeed={0.45}
          />
        </Canvas>
      ) : (
        <WebGLFallback
          title="Brexpiprazole 3D Conformer"
          subtitle="Formula: C25H27N3O2S · MW: 433.6 g/mol · PubChem CID 11978813."
        />
      )}

      {/* Top Metadata & Selected Atom */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 flex flex-wrap items-center gap-2">
        <span className="font-clinical rounded-lg border border-[#D4D9DF] bg-white/95 px-3 py-1 text-[11px] font-medium text-[#2E343B] shadow-sm">
          PubChem CID 11978813 · C<sub>25</sub>H<sub>27</sub>N<sub>3</sub>O<sub>2</sub>S · MW 433.6
        </span>
        {selectedAtom && (
          <span className="font-clinical rounded-lg border border-[#3050F8]/35 bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#1E3A8A] shadow-sm">
            Atom #{selectedAtom.id}: {ELEMENT_NAMES[selectedAtom.element] ?? selectedAtom.element} (
            {selectedAtom.x.toFixed(2)}, {selectedAtom.y.toFixed(2)}, {selectedAtom.z.toFixed(2)})
          </span>
        )}
      </div>

      {/* Bottom CPK Legend + Controls */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5 rounded-lg border border-[#D4D9DF] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#2E343B] shadow-sm">
          {[
            { el: 'C', name: 'C' },
            { el: 'H', name: 'H' },
            { el: 'N', name: 'N' },
            { el: 'O', name: 'O' },
            { el: 'S', name: 'S' },
          ].map(({ el, name }) => (
            <span key={el} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: CPK_COLORS[el] }}
              />
              {name}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowH((v) => !v)}
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D9DF] bg-white/95 px-3 text-[11px] font-medium text-[#2E343B] shadow-sm hover:border-[#9CA3AF]"
          >
            {showH ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showH ? 'Hide H' : 'Show H'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedAtom(null);
              setFitTrigger((n) => n + 1);
            }}
            className="flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[#D4D9DF] bg-white/95 px-3 text-[11px] font-medium text-[#2E343B] shadow-sm hover:border-[#9CA3AF]"
          >
            <Maximize className="h-3 w-3" /> Fit to View
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedAtom(null);
              setFitTrigger((n) => n + 1);
            }}
            className="flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[#D4D9DF] bg-white/95 px-3 text-[11px] font-medium text-[#2E343B] shadow-sm hover:border-[#9CA3AF]"
            aria-label="Reset molecule camera"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
