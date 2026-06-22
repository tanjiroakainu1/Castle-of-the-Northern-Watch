import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { woodMaterial } from '../utils/materials'

interface TorchProps {
  position: [number, number, number]
  rotation?: [number, number, number]
}

export function Torch({ position, rotation = [0, 0, 0] }: TorchProps) {
  const flameRef = useRef<THREE.PointLight>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const flicker = 0.85 + Math.sin(t * 12) * 0.08 + Math.sin(t * 23) * 0.05

    if (flameRef.current) {
      flameRef.current.intensity = 2.2 * flicker
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(0.9 + flicker * 0.15)
    }
  })

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, -0.3, 0]} material={woodMaterial('#3d2b1f')}>
        <cylinderGeometry args={[0.04, 0.05, 0.6, 8]} />
      </mesh>
      <mesh position={[0, 0.05, 0]} material={woodMaterial('#2a1e14')}>
        <cylinderGeometry args={[0.06, 0.04, 0.15, 8]} />
      </mesh>
      <mesh ref={glowRef} position={[0, 0.25, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ff8c2a" transparent opacity={0.9} />
      </mesh>
      <pointLight
        ref={flameRef}
        position={[0, 0.3, 0]}
        color="#ff9a3c"
        intensity={2.2}
        distance={8}
        decay={2}
        castShadow
      />
    </group>
  )
}
