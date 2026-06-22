import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { clothMaterial } from '../utils/materials'
import { zombiePosition } from '../scene/zombieTarget'

interface WatcherProps {
  position: [number, number, number]
  variant?: 'guard' | 'villager' | 'noble'
  watchZombie?: boolean
}

const lookAtTarget = new THREE.Vector3()

export function Watcher({ position, variant = 'villager', watchZombie = true }: WatcherProps) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const bodyRef = useRef<THREE.Group>(null)

  const materials = useMemo(() => {
    const skin = new THREE.MeshStandardMaterial({ color: '#c9a88a', roughness: 0.8 })
    const guardMail = new THREE.MeshStandardMaterial({ color: '#5a5e66', roughness: 0.55, metalness: 0.5 })
    const villagerCoat = clothMaterial('#4a3d32')
    const nobleCoat = clothMaterial('#2a3a5c')
    const fur = clothMaterial('#5c4a38')
    return { skin, guardMail, villagerCoat, nobleCoat, fur }
  }, [])

  const coat = variant === 'guard' ? materials.guardMail
    : variant === 'noble' ? materials.nobleCoat
    : materials.villagerCoat

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.008
    }

    if (watchZombie && headRef.current) {
      lookAtTarget.copy(zombiePosition)
      headRef.current.lookAt(lookAtTarget)
      headRef.current.rotation.x = Math.max(headRef.current.rotation.x, -0.4)
      headRef.current.rotation.z = Math.sin(t * 0.5) * 0.02
    }

    if (watchZombie && bodyRef.current) {
      const dx = zombiePosition.x - position[0]
      const dz = zombiePosition.z - position[2]
      const angle = Math.atan2(dx, dz)
      bodyRef.current.rotation.y = angle - Math.PI
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <group ref={bodyRef}>
        {/* Legs */}
        <mesh position={[-0.08, 0.4, 0]} material={coat}>
          <capsuleGeometry args={[0.07, 0.4, 4, 8]} />
        </mesh>
        <mesh position={[0.08, 0.4, 0]} material={coat}>
          <capsuleGeometry args={[0.07, 0.4, 4, 8]} />
        </mesh>

        {/* Torso */}
        <mesh position={[0, 0.95, 0]} material={coat}>
          <capsuleGeometry args={[0.18, 0.45, 6, 10]} />
        </mesh>

        {variant === 'noble' && (
          <mesh position={[0, 1.1, 0.1]} material={materials.fur}>
            <boxGeometry args={[0.36, 0.5, 0.08]} />
          </mesh>
        )}

        {/* Arms — one pointing toward zombie */}
        <mesh position={[-0.22, 0.9, 0.05]} rotation={[0.3, 0, 0.2]} material={coat}>
          <capsuleGeometry args={[0.05, 0.32, 4, 8]} />
        </mesh>
        <mesh position={[0.22, 0.95, 0.1]} rotation={[0.5, 0, -0.1]} material={materials.skin}>
          <capsuleGeometry args={[0.05, 0.32, 4, 8]} />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 1.42, 0]}>
          <mesh material={materials.skin}>
            <sphereGeometry args={[0.12, 10, 10]} />
          </mesh>
          {variant === 'guard' && (
            <mesh position={[0, 0.06, 0]} material={new THREE.MeshStandardMaterial({ color: '#6e737c', metalness: 0.7, roughness: 0.3 })}>
              <sphereGeometry args={[0.14, 10, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            </mesh>
          )}
          {variant === 'villager' && (
            <mesh position={[0, 0.1, 0]} material={clothMaterial('#3a2a1a')}>
              <coneGeometry args={[0.14, 0.2, 8]} />
            </mesh>
          )}
          {variant === 'noble' && (
            <mesh position={[0, 0.08, 0]} material={clothMaterial('#1a1a2a')}>
              <cylinderGeometry args={[0.13, 0.14, 0.12, 8]} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  )
}
