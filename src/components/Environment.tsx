import { useMemo } from 'react'
import * as THREE from 'three'
import { Cloud } from '@react-three/drei'
import {
  snowMaterial,
  stoneMaterial,
  woodMaterial,
} from '../utils/materials'
import { ZOMBIE_PATH } from '../scene/castleLayout'

function Tree({ position }: { position: [number, number, number] }) {
  const { trunk, leaves, snow } = useMemo(
    () => ({
      trunk: woodMaterial('#3a2a20'),
      leaves: new THREE.MeshStandardMaterial({ color: '#1e3a22', roughness: 0.85 }),
      snow: snowMaterial('#e8eef5'),
    }),
    [],
  )

  const scale = 0.8 + (Math.abs(position[0] + position[2]) % 5) * 0.12

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.2, 0]} material={trunk} castShadow>
        <cylinderGeometry args={[0.15, 0.25, 2.4, 6]} />
      </mesh>
      <mesh position={[0, 3.2, 0]} material={leaves} castShadow>
        <coneGeometry args={[1.4, 2.8, 8]} />
      </mesh>
      <mesh position={[0, 4.2, 0]} material={leaves} castShadow>
        <coneGeometry args={[1.1, 2.2, 8]} />
      </mesh>
      <mesh position={[0, 4.8, 0]} material={snow} receiveShadow>
        <coneGeometry args={[1.15, 0.5, 8]} />
      </mesh>
    </group>
  )
}

const TREE_POSITIONS: [number, number, number][] = [
  [-28, 0, -22], [-32, 0, -8], [-25, 0, 12], [-30, 0, 28],
  [28, 0, -20], [32, 0, -5], [26, 0, 18], [30, 0, 30],
  [-18, 0, 28], [20, 0, 32], [-35, 0, 5], [35, 0, 10],
]

const CLOUDS = [
  { position: [-25, 22, -15] as [number, number, number], speed: 0.25, opacity: 0.65, color: '#9aa8b8' },
  { position: [20, 26, 10] as [number, number, number], speed: 0.2, opacity: 0.6, color: '#8a98a8' },
  { position: [0, 30, -30] as [number, number, number], speed: 0.22, opacity: 0.7, color: '#7a8898' },
  { position: [-10, 18, 20] as [number, number, number], speed: 0.18, opacity: 0.55, color: '#a0aebe' },
]

interface EnvironmentProps {
  cloudCount?: number
}

export function Environment({ cloudCount = 4 }: EnvironmentProps) {
  const { snowGround, moatMat, pathMat, hillMat, driftMat } = useMemo(
    () => ({
      snowGround: snowMaterial('#d8e2ec'),
      moatMat: new THREE.MeshStandardMaterial({
        color: '#2a4050',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.9,
      }),
      pathMat: stoneMaterial('#a8b0b8', 0.92),
      hillMat: new THREE.MeshStandardMaterial({ color: '#8a9aaa', roughness: 1 }),
      driftMat: snowMaterial('#eef2f8'),
    }),
    [],
  )

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow material={snowGround}>
        <planeGeometry args={[120, 120, 16, 16]} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow material={moatMat}>
        <ringGeometry args={[15, 22, 48]} />
      </mesh>

      {/* Main road to gate */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, ZOMBIE_PATH.surfaceY, -24]} receiveShadow material={pathMat}>
        <planeGeometry args={[5, 14]} />
      </mesh>

      {/* Zombie patrol zone — trodden snow loop outside walls */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, ZOMBIE_PATH.surfaceY, -24.5]} receiveShadow>
        <planeGeometry args={[16, 13]} />
        <meshStandardMaterial color="#b8c4d0" roughness={0.98} />
      </mesh>

      {[
        { pos: [-20, 0.3, -10] as [number, number, number], scale: [3, 0.6, 2] as [number, number, number] },
        { pos: [18, 0.25, -12] as [number, number, number], scale: [2.5, 0.5, 2] as [number, number, number] },
        { pos: [-8, 0.2, 20] as [number, number, number], scale: [4, 0.4, 3] as [number, number, number] },
      ].map((drift, i) => (
        <mesh key={i} position={drift.pos} scale={drift.scale} receiveShadow material={driftMat}>
          <sphereGeometry args={[1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
      ))}

      {[
        { pos: [-40, 0, -30] as [number, number, number], scale: [1.2, 0.4, 1] as [number, number, number] },
        { pos: [38, 0, -28] as [number, number, number], scale: [1, 0.35, 0.9] as [number, number, number] },
        { pos: [0, 0, 42] as [number, number, number], scale: [1.5, 0.3, 0.8] as [number, number, number] },
      ].map((hill, i) => (
        <mesh key={i} position={hill.pos} scale={hill.scale} receiveShadow material={hillMat}>
          <sphereGeometry args={[18, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
      ))}

      {TREE_POSITIONS.map((pos, i) => (
        <Tree key={i} position={pos} />
      ))}

      {CLOUDS.slice(0, cloudCount).map((cloud, i) => (
        <Cloud key={i} {...cloud} />
      ))}
    </group>
  )
}
