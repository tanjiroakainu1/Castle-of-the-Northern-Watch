import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { clothMaterial, metalMaterial, woodMaterial } from '../utils/materials'
import { zombiePosition } from '../scene/zombieTarget'

interface GuardProps {
  position: [number, number, number]
  rotation?: number
  variant?: 'spear' | 'sword' | 'crossbow'
  watchZombie?: boolean
}

const lookTarget = new THREE.Vector3()

export function Guard({ position, rotation = 0, variant = 'spear', watchZombie = false }: GuardProps) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.2 + rotation) * 0.015
    }
    if (headRef.current) {
      if (watchZombie) {
        lookTarget.copy(zombiePosition)
        headRef.current.lookAt(lookTarget)
        headRef.current.rotation.x = Math.max(headRef.current.rotation.x, -0.3)
      } else {
        headRef.current.rotation.y = Math.sin(t * 0.4 + rotation * 2) * 0.12
      }
    }
  })

  const { skin, leather, chainmail, plate, helmet, visor } = useMemo(() => ({
    skin: new THREE.MeshStandardMaterial({ color: '#c9a88a', roughness: 0.8 }),
    leather: clothMaterial('#3a2e24'),
    chainmail: metalMaterial('#5a5e66', 0.55),
    plate: metalMaterial('#7a7f88', 0.28),
    helmet: metalMaterial('#6e737c', 0.22),
    visor: new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.5 }),
  }), [])

  return (
    <group ref={groupRef} position={position} rotation={[0, rotation, 0]}>
      {/* Legs */}
      <mesh position={[-0.12, 0.45, 0]} material={leather}>
        <capsuleGeometry args={[0.09, 0.5, 4, 8]} />
      </mesh>
      <mesh position={[0.12, 0.45, 0]} material={leather}>
        <capsuleGeometry args={[0.09, 0.5, 4, 8]} />
      </mesh>

      {/* Boots */}
      <mesh position={[-0.12, 0.08, 0.04]} material={leather}>
        <boxGeometry args={[0.14, 0.12, 0.22]} />
      </mesh>
      <mesh position={[0.12, 0.08, 0.04]} material={leather}>
        <boxGeometry args={[0.14, 0.12, 0.22]} />
      </mesh>

      {/* Torso — chainmail under plate */}
      <mesh position={[0, 1.05, 0]} material={chainmail}>
        <capsuleGeometry args={[0.22, 0.55, 6, 12]} />
      </mesh>
      <mesh position={[0, 1.15, 0.08]} material={plate}>
        <boxGeometry args={[0.42, 0.45, 0.12]} />
      </mesh>

      {/* Pauldrons */}
      <mesh position={[-0.28, 1.35, 0]} rotation={[0, 0, 0.3]} material={plate}>
        <sphereGeometry args={[0.12, 8, 8]} />
      </mesh>
      <mesh position={[0.28, 1.35, 0]} rotation={[0, 0, -0.3]} material={plate}>
        <sphereGeometry args={[0.12, 8, 8]} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.32, 0.95, 0]} rotation={[0, 0, 0.15]} material={chainmail}>
        <capsuleGeometry args={[0.07, 0.4, 4, 8]} />
      </mesh>
      <mesh position={[0.32, 0.95, 0]} rotation={[0, 0, -0.15]} material={chainmail}>
        <capsuleGeometry args={[0.07, 0.4, 4, 8]} />
      </mesh>

      {/* Gauntlets */}
      <mesh position={[-0.34, 0.68, 0]} material={plate}>
        <boxGeometry args={[0.1, 0.12, 0.1]} />
      </mesh>
      <mesh position={[0.34, 0.68, 0]} material={plate}>
        <boxGeometry args={[0.1, 0.12, 0.1]} />
      </mesh>

      {/* Tabard */}
      <mesh position={[0, 0.85, 0.14]} material={clothMaterial('#4a3a2a')}>
        <boxGeometry args={[0.38, 0.7, 0.04]} />
      </mesh>

      {/* Head group */}
      <group ref={headRef} position={[0, 1.65, 0]}>
        <mesh material={skin}>
          <sphereGeometry args={[0.14, 12, 12]} />
        </mesh>
        <mesh position={[0, 0.08, 0]} material={helmet}>
          <sphereGeometry args={[0.17, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        </mesh>
        <mesh position={[0, 0.14, 0]} material={helmet}>
          <boxGeometry args={[0.04, 0.18, 0.22]} />
        </mesh>
        {/* Visor slit */}
        <mesh position={[0, 0.02, 0.14]} material={visor}>
          <boxGeometry args={[0.2, 0.04, 0.02]} />
        </mesh>
      </group>

      {/* Weapon */}
      {variant === 'spear' && (
        <group position={[0.38, 1.0, 0.1]} rotation={[0, 0, -0.1]}>
          <mesh position={[0, 0.5, 0]} material={woodMaterial('#5c4030')}>
            <cylinderGeometry args={[0.025, 0.03, 1.8, 6]} />
          </mesh>
          <mesh position={[0, 1.35, 0]} material={metalMaterial('#a8adb8', 0.2)}>
            <coneGeometry args={[0.06, 0.25, 6]} />
          </mesh>
        </group>
      )}
      {variant === 'sword' && (
        <group position={[0.38, 0.85, 0.1]} rotation={[0, 0, -0.3]}>
          <mesh material={metalMaterial('#9aa0ab', 0.25)}>
            <boxGeometry args={[0.04, 0.7, 0.01]} />
          </mesh>
          <mesh position={[0, -0.38, 0]} material={metalMaterial('#6b4c2a', 0.4)}>
            <boxGeometry args={[0.14, 0.04, 0.04]} />
          </mesh>
          <mesh position={[0, -0.42, 0]} material={woodMaterial('#3d2b1f')}>
            <cylinderGeometry args={[0.03, 0.03, 0.12, 6]} />
          </mesh>
        </group>
      )}
      {variant === 'crossbow' && (
        <group position={[0.3, 1.0, 0.2]} rotation={[0, -0.4, 0]}>
          <mesh material={woodMaterial('#4a3528')}>
            <boxGeometry args={[0.06, 0.5, 0.08]} />
          </mesh>
          <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={metalMaterial('#7a7f88', 0.4)}>
            <cylinderGeometry args={[0.02, 0.02, 0.45, 6]} />
          </mesh>
        </group>
      )}

      {/* Shield on back for some guards */}
      {variant === 'sword' && (
        <mesh position={[0, 1.1, -0.22]} rotation={[0, 0, 0]} material={metalMaterial('#5a4a38', 0.5)}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 16, 1, false, 0, Math.PI]} />
        </mesh>
      )}
    </group>
  )
}
