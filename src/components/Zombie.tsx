import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ZOMBIE_PATH, zombieGroundPosition } from '../scene/castleLayout'
import { zombiePosition } from '../scene/zombieTarget'
import { zombieMats } from '../utils/zombieMaterials'

const { waypoints, speed, scale } = ZOMBIE_PATH
const tempVec = new THREE.Vector3()

function waypointWorld(index: number, out: THREE.Vector3) {
  const [x, z] = waypoints[index]
  const pos = zombieGroundPosition(x, z)
  out.set(pos[0], pos[1], pos[2])
  return out
}

function Leg({
  side,
  thighRef,
  shinRef,
  mats,
}: {
  side: -1 | 1
  thighRef: React.RefObject<THREE.Mesh | null>
  shinRef: React.RefObject<THREE.Mesh | null>
  mats: ReturnType<typeof useZombieMaterials>
}) {
  const x = side * 0.13
  return (
    <group position={[x, 0, 0]}>
      {/* Boot */}
      <mesh position={[0, 0.07, 0.03]} material={mats.boot} castShadow receiveShadow>
        <boxGeometry args={[0.13, 0.1, 0.24]} />
      </mesh>
      <mesh position={[0, 0.12, 0.1]} material={mats.tornCloth} castShadow>
        <boxGeometry args={[0.11, 0.06, 0.08]} />
      </mesh>
      {/* Shin — exposed bone gash */}
      <mesh ref={shinRef} position={[0, 0.3, 0]} material={mats.decayedSkin} castShadow>
        <capsuleGeometry args={[0.065, 0.28, 6, 10]} />
      </mesh>
      <mesh position={[side * 0.04, 0.32, 0.05]} material={mats.bone}>
        <boxGeometry args={[0.03, 0.14, 0.03]} />
      </mesh>
      <mesh position={[0, 0.28, 0.06]} material={mats.driedBlood}>
        <boxGeometry args={[0.08, 0.1, 0.02]} />
      </mesh>
      {/* Thigh */}
      <mesh ref={thighRef} position={[0, 0.6, 0]} material={mats.tornCloth} castShadow>
        <capsuleGeometry args={[0.085, 0.32, 6, 10]} />
      </mesh>
      <mesh position={[0, 0.58, 0.07]} material={mats.rottenFlesh}>
        <boxGeometry args={[0.1, 0.2, 0.04]} />
      </mesh>
    </group>
  )
}

function Arm({
  side,
  upperRef,
  foreRef,
  dangling,
  mats,
}: {
  side: -1 | 1
  upperRef: React.RefObject<THREE.Mesh | null>
  foreRef: React.RefObject<THREE.Group | null>
  dangling?: boolean
  mats: ReturnType<typeof useZombieMaterials>
}) {
  const x = side * 0.3
  return (
    <group position={[x, 1.12, dangling ? -0.05 : 0.02]} rotation={[dangling ? 0.6 : 0.2, 0, side * (dangling ? 0.35 : 0.15)]}>
      <mesh ref={upperRef} position={[0, 0, 0]} material={mats.decayedSkin} castShadow>
        <capsuleGeometry args={[0.06, 0.28, 6, 10]} />
      </mesh>
      <mesh position={[side * 0.03, 0.05, 0.04]} material={mats.driedBlood}>
        <boxGeometry args={[0.06, 0.12, 0.03]} />
      </mesh>
      <group ref={foreRef} position={[side * 0.04, -0.22, dangling ? 0.08 : 0.12]} rotation={[dangling ? 0.4 : 0.5, 0, 0]}>
        <mesh material={mats.decayedSkin} castShadow>
          <capsuleGeometry args={[0.05, 0.26, 6, 10]} />
        </mesh>
        {/* Hand — clawed fingers */}
        <group position={[0, -0.2, 0.04]} rotation={[0.2, 0, 0]}>
          <mesh material={mats.decayedSkin}>
            <boxGeometry args={[0.08, 0.06, 0.05]} />
          </mesh>
          {[-0.03, 0, 0.03].map((fx, i) => (
            <mesh key={i} position={[fx, -0.06, 0.02]} rotation={[0.5, 0, fx * 3]} material={mats.decayedSkin}>
              <capsuleGeometry args={[0.012, 0.07, 4, 6]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

function ZombieHead({ headRef, mats }: {
  headRef: React.RefObject<THREE.Group | null>
  mats: ReturnType<typeof useZombieMaterials>
}) {
  return (
    <group ref={headRef} position={[0, 1.62, 0.1]} rotation={[0.2, 0, 0]}>
      {/* Skull base */}
      <mesh material={mats.decayedSkin} castShadow>
        <sphereGeometry args={[0.155, 14, 14]} />
      </mesh>
      {/* Sunken temple */}
      <mesh position={[0.12, 0.04, 0.02]} rotation={[0, 0.4, 0]} material={mats.rottenFlesh}>
        <sphereGeometry args={[0.05, 8, 8]} />
      </mesh>
      <mesh position={[-0.12, 0.04, 0.02]} rotation={[0, -0.4, 0]} material={mats.rottenFlesh}>
        <sphereGeometry args={[0.05, 8, 8]} />
      </mesh>
      {/* Brow ridge */}
      <mesh position={[0, 0.06, 0.12]} material={mats.rottenFlesh}>
        <boxGeometry args={[0.22, 0.05, 0.08]} />
      </mesh>
      {/* Glowing eyes */}
      <mesh position={[-0.055, 0.02, 0.13]} material={mats.eyeGlow}>
        <sphereGeometry args={[0.028, 8, 8]} />
      </mesh>
      <mesh position={[0.055, 0.02, 0.13]} material={mats.eyeGlow}>
        <sphereGeometry args={[0.028, 8, 8]} />
      </mesh>
      {/* Eye sockets (dark) */}
      <mesh position={[-0.055, 0.02, 0.11]} material={mats.tornCloth}>
        <sphereGeometry args={[0.035, 8, 8]} />
      </mesh>
      <mesh position={[0.055, 0.02, 0.11]} material={mats.tornCloth}>
        <sphereGeometry args={[0.035, 8, 8]} />
      </mesh>
      {/* Nose — torn off */}
      <mesh position={[0, -0.02, 0.14]} material={mats.driedBlood}>
        <boxGeometry args={[0.04, 0.05, 0.02]} />
      </mesh>
      {/* Jaw — hanging open */}
      <group position={[0, -0.1, 0.04]} rotation={[0.45, 0, 0]}>
        <mesh material={mats.decayedSkin} castShadow>
          <boxGeometry args={[0.14, 0.08, 0.12]} />
        </mesh>
        {/* Teeth */}
        {[-0.04, -0.015, 0.015, 0.04].map((tx, i) => (
          <mesh key={i} position={[tx, 0.02, 0.06]} material={mats.bone}>
            <boxGeometry args={[0.018, 0.04, 0.015]} />
          </mesh>
        ))}
        {/* Tongue */}
        <mesh position={[0, -0.02, 0.04]} material={mats.driedBlood}>
          <boxGeometry args={[0.05, 0.02, 0.06]} />
        </mesh>
      </group>
      {/* Exposed skull patch */}
      <mesh position={[0.08, 0.1, -0.02]} rotation={[0.2, 0.3, 0.2]} material={mats.bone}>
        <sphereGeometry args={[0.06, 8, 8]} />
      </mesh>
      {/* Matted hair tufts */}
      {[-0.08, 0, 0.08].map((hx, i) => (
        <mesh key={i} position={[hx, 0.14, -0.04]} rotation={[0.4, 0, hx * 2]} material={mats.hair}>
          <coneGeometry args={[0.04, 0.14, 5]} />
        </mesh>
      ))}
      {/* Blood drip from mouth */}
      <mesh position={[0.03, -0.14, 0.12]} material={mats.driedBlood}>
        <capsuleGeometry args={[0.012, 0.08, 4, 6]} />
      </mesh>
    </group>
  )
}

function ZombieTorso({ torsoRef, mats }: {
  torsoRef: React.RefObject<THREE.Group | null>
  mats: ReturnType<typeof useZombieMaterials>
}) {
  return (
    <group ref={torsoRef} position={[0, 0.95, 0.04]} rotation={[0.28, 0, 0]}>
      {/* Ribcage */}
      <mesh material={mats.rottenFlesh} castShadow>
        <capsuleGeometry args={[0.2, 0.48, 8, 14]} />
      </mesh>
      {/* Exposed ribs */}
      {[-0.12, -0.06, 0, 0.06, 0.12].map((rx, i) => (
        <mesh key={i} position={[rx, 0.05, 0.14]} rotation={[0.1, 0, rx * 0.5]} material={mats.bone}>
          <capsuleGeometry args={[0.015, 0.22, 4, 6]} />
        </mesh>
      ))}
      {/* Spine bump */}
      <mesh position={[0, 0, -0.12]} material={mats.bone}>
        <capsuleGeometry args={[0.025, 0.35, 4, 6]} />
      </mesh>
      {/* Torn shirt flaps */}
      <mesh position={[-0.18, -0.1, 0.08]} rotation={[0, 0.3, -0.4]} material={mats.raggedCoat}>
        <boxGeometry args={[0.14, 0.35, 0.03]} />
      </mesh>
      <mesh position={[0.16, -0.08, 0.06]} rotation={[0, -0.2, 0.35]} material={mats.raggedCoat}>
        <boxGeometry args={[0.12, 0.3, 0.03]} />
      </mesh>
      {/* Chest wound */}
      <mesh position={[0.06, 0.1, 0.16]} material={mats.driedBlood}>
        <boxGeometry args={[0.14, 0.18, 0.04]} />
      </mesh>
      <mesh position={[0.06, 0.1, 0.18]} material={mats.rottenFlesh}>
        <boxGeometry args={[0.1, 0.12, 0.02]} />
      </mesh>
      {/* Hanging intestine */}
      <mesh position={[-0.08, -0.2, 0.12]} rotation={[0.5, 0.2, 0.3]} material={mats.rottenFlesh}>
        <capsuleGeometry args={[0.03, 0.18, 4, 6]} />
      </mesh>
      <mesh position={[0.1, -0.22, 0.1]} rotation={[0.6, -0.1, -0.2]} material={mats.driedBlood}>
        <capsuleGeometry args={[0.025, 0.14, 4, 6]} />
      </mesh>
      {/* Belt rags */}
      <mesh position={[0, -0.18, 0.1]} material={mats.tornCloth}>
        <boxGeometry args={[0.36, 0.06, 0.1]} />
      </mesh>
      {/* Collar bone */}
      <mesh position={[-0.14, 0.28, 0.02]} rotation={[0, 0, 0.5]} material={mats.bone}>
        <capsuleGeometry args={[0.02, 0.12, 4, 6]} />
      </mesh>
      <mesh position={[0.14, 0.28, 0.02]} rotation={[0, 0, -0.5]} material={mats.bone}>
        <capsuleGeometry args={[0.02, 0.12, 4, 6]} />
      </mesh>
    </group>
  )
}

function useZombieMaterials() {
  return useMemo(
    () => ({
      decayedSkin: zombieMats.decayedSkin(),
      rottenFlesh: zombieMats.rottenFlesh(),
      bone: zombieMats.bone(),
      driedBlood: zombieMats.driedBlood(),
      tornCloth: zombieMats.tornCloth(),
      raggedCoat: zombieMats.raggedCoat(),
      eyeGlow: zombieMats.eyeGlow(),
      hair: zombieMats.hair(),
      boot: zombieMats.boot(),
    }),
    [],
  )
}

export function Zombie() {
  const groupRef = useRef<THREE.Group>(null)
  const torsoRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const lightRef = useRef<THREE.PointLight>(null)
  const leftThighRef = useRef<THREE.Mesh>(null)
  const rightThighRef = useRef<THREE.Mesh>(null)
  const leftShinRef = useRef<THREE.Mesh>(null)
  const rightShinRef = useRef<THREE.Mesh>(null)
  const leftUpperArmRef = useRef<THREE.Mesh>(null)
  const rightUpperArmRef = useRef<THREE.Mesh>(null)
  const leftForeRef = useRef<THREE.Group>(null)
  const rightForeRef = useRef<THREE.Group>(null)

  const progress = useRef(0)
  const segment = useRef(0)
  const mats = useZombieMaterials()

  const startPos = useMemo(() => zombieGroundPosition(waypoints[0][0], waypoints[0][1]), [])

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return

    const t = clock.getElapsedTime()
    const fromIdx = segment.current
    const toIdx = (fromIdx + 1) % waypoints.length

    const from = waypointWorld(fromIdx, new THREE.Vector3())
    const to = waypointWorld(toIdx, tempVec)
    const segLength = from.distanceTo(to)

    progress.current += (speed * delta) / Math.max(segLength, 0.01)
    if (progress.current >= 1) {
      progress.current = 0
      segment.current = toIdx
    }

    groupRef.current.position.lerpVectors(from, to, progress.current)

    const dx = to.x - from.x
    const dz = to.z - from.z
    if (dx * dx + dz * dz > 0.0001) {
      groupRef.current.rotation.y = Math.atan2(dx, dz)
    }

    const bob = Math.abs(Math.sin(t * 3.2)) * 0.05
    groupRef.current.position.y += bob

    zombiePosition.copy(groupRef.current.position)
    zombiePosition.y += 1.45

    if (lightRef.current) {
      lightRef.current.intensity = 2 + Math.sin(t * 4) * 0.4
    }

    const stride = Math.sin(t * 3.6) * 0.45
    const drag = Math.sin(t * 1.8) * 0.15

    if (leftThighRef.current) leftThighRef.current.rotation.x = stride * 0.7
    if (rightThighRef.current) rightThighRef.current.rotation.x = -stride * 0.7
    if (leftShinRef.current) leftShinRef.current.rotation.x = Math.max(0, stride * 0.5)
    if (rightShinRef.current) rightShinRef.current.rotation.x = Math.max(0, -stride * 0.5)

    if (leftUpperArmRef.current) leftUpperArmRef.current.rotation.x = -stride * 0.3 + 0.5 + drag
    if (rightUpperArmRef.current) rightUpperArmRef.current.rotation.x = stride * 0.25 + 0.35
    if (leftForeRef.current) leftForeRef.current.rotation.x = 0.4 + Math.sin(t * 2.1) * 0.2
    if (rightForeRef.current) rightForeRef.current.rotation.x = 0.55 + stride * 0.15

    if (torsoRef.current) {
      torsoRef.current.rotation.z = Math.sin(t * 1.4) * 0.06
      torsoRef.current.rotation.x = 0.28 + Math.sin(t * 2.8) * 0.04
    }

    if (headRef.current) {
      headRef.current.rotation.x = 0.2 + Math.sin(t * 1.5) * 0.12
      headRef.current.rotation.z = Math.sin(t * 2.2) * 0.1
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.08
    }
  })

  return (
    <group ref={groupRef} position={startPos} scale={scale}>
      <pointLight ref={lightRef} position={[0, 1.5, 0.3]} color="#55ee33" intensity={2} distance={7} decay={2} />

      <Leg side={-1} thighRef={leftThighRef} shinRef={leftShinRef} mats={mats} />
      <Leg side={1} thighRef={rightThighRef} shinRef={rightShinRef} mats={mats} />

      <ZombieTorso torsoRef={torsoRef} mats={mats} />

      <Arm side={-1} upperRef={leftUpperArmRef} foreRef={leftForeRef} dangling mats={mats} />
      <Arm side={1} upperRef={rightUpperArmRef} foreRef={rightForeRef} mats={mats} />

      <ZombieHead headRef={headRef} mats={mats} />

      {/* Shoulder stump wound */}
      <mesh position={[-0.26, 1.28, -0.02]} material={mats.driedBlood}>
        <sphereGeometry args={[0.05, 8, 8]} />
      </mesh>
    </group>
  )
}
