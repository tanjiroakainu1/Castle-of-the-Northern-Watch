import { useMemo } from 'react'
import { stoneMaterial, metalMaterial, woodMaterial, darkMaterial, emissiveWindowMaterial, bannerMaterial, snowMaterial } from '../utils/materials'
import { CASTLE_LAYOUT, SURFACES } from '../scene/castleLayout'
import { Torch } from './Torch'

function Walkway({ start, end, y, width = 1.6 }: {
  start: [number, number]
  end: [number, number]
  y: number
  width?: number
}) {
  const stone = stoneMaterial('#8a8278', 0.9)
  const dx = end[0] - start[0]
  const dz = end[1] - start[1]
  const length = Math.sqrt(dx * dx + dz * dz)
  const angle = Math.atan2(dx, dz)
  const midX = (start[0] + end[0]) / 2
  const midZ = (start[1] + end[1]) / 2

  return (
    <mesh position={[midX, y, midZ]} rotation={[0, angle, 0]} material={stone} receiveShadow>
      <boxGeometry args={[width, 0.15, length]} />
    </mesh>
  )
}

function Battlements({ length, position, rotation = [0, 0, 0] }: {
  length: number
  position: [number, number, number]
  rotation?: [number, number, number]
}) {
  const count = Math.floor(length / 1.2)
  const stone = stoneMaterial('#9a9288')

  return (
    <group position={position} rotation={rotation}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          position={[(i - count / 2) * 1.2 + 0.6, 0, 0]}
          material={stone}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.7, 1.2, 0.8]} />
        </mesh>
      ))}
    </group>
  )
}

function Tower({ position, height = 8, radius = 2.2 }: {
  position: [number, number, number]
  height?: number
  radius?: number
}) {
  const stone = stoneMaterial('#8f877c')
  const roofMat = stoneMaterial('#5c4a3a', 0.88)

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} material={stone} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius * 1.05, height, 16]} />
      </mesh>
      {/* Tower roof */}
      <mesh position={[0, height + 1.2, 0]} material={roofMat} castShadow>
        <coneGeometry args={[radius * 1.15, 2.4, 16]} />
      </mesh>
      {/* Arrow slits */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * radius * 0.98, height * 0.6, Math.sin(angle) * radius * 0.98]}
          rotation={[0, -angle, 0]}
          material={darkMaterial()}
        >
          <boxGeometry args={[0.08, 0.6, 0.15]} />
        </mesh>
      ))}
      <Battlements length={radius * 4} position={[0, height + 0.6, 0]} />
      <mesh position={[0, height + 1.3, 0]} receiveShadow material={snowMaterial()}>
        <cylinderGeometry args={[radius * 1.12, radius * 1.12, 0.25, 16]} />
      </mesh>
      <Torch position={[radius * 0.7, height * 0.35, radius * 0.7]} />
    </group>
  )
}

function Wall({ start, end, height = 5, thickness = 1.4 }: {
  start: [number, number]
  end: [number, number]
  height?: number
  thickness?: number
}) {
  const stone = stoneMaterial('#948c82')
  const dx = end[0] - start[0]
  const dz = end[1] - start[1]
  const length = Math.sqrt(dx * dx + dz * dz)
  const angle = Math.atan2(dx, dz)
  const midX = (start[0] + end[0]) / 2
  const midZ = (start[1] + end[1]) / 2

  return (
    <group position={[midX, 0, midZ]} rotation={[0, angle, 0]}>
      <mesh position={[0, height / 2, 0]} material={stone} castShadow receiveShadow>
        <boxGeometry args={[thickness, height, length]} />
      </mesh>
      <Battlements length={length - 1} position={[0, height + 0.6, 0]} />
    </group>
  )
}

function Gatehouse({ position }: { position: [number, number, number] }) {
  const stone = stoneMaterial('#8a8278')
  const wood = woodMaterial('#3d2b1f')
  const iron = metalMaterial('#4a4e55', 0.45)

  return (
    <group position={position}>
      {/* Main gate structure */}
      <mesh position={[-2.5, 3.5, 0]} material={stone} castShadow receiveShadow>
        <boxGeometry args={[2, 7, 3]} />
      </mesh>
      <mesh position={[2.5, 3.5, 0]} material={stone} castShadow receiveShadow>
        <boxGeometry args={[2, 7, 3]} />
      </mesh>
      <mesh position={[0, 6.5, 0]} material={stone} castShadow receiveShadow>
        <boxGeometry args={[7, 2, 3.2]} />
      </mesh>

      {/* Archway */}
      <mesh position={[0, 2.8, 0]} material={stone} castShadow receiveShadow>
        <boxGeometry args={[4.5, 5.6, 2.8]} />
      </mesh>
      <mesh position={[0, 1.5, 0]} material={darkMaterial('#0a0a0a')}>
        <boxGeometry args={[3.2, 3.2, 3]} />
      </mesh>

      {/* Portcullis */}
      <group position={[0, 2.5, 0.5]}>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={i} position={[(i - 3) * 0.35, 0, 0]} material={iron} castShadow>
            <boxGeometry args={[0.06, 4.5, 0.06]} />
          </mesh>
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <mesh key={`h-${i}`} position={[0, (i - 1.5) * 1.1, 0]} material={iron}>
            <boxGeometry args={[2.2, 0.06, 0.06]} />
          </mesh>
        ))}
      </group>

      {/* Wooden doors (open) */}
      <mesh position={[-1.4, 1.8, 0.2]} rotation={[0, 0.6, 0]} material={wood} castShadow>
        <boxGeometry args={[1.3, 3.4, 0.15]} />
      </mesh>
      <mesh position={[1.4, 1.8, 0.2]} rotation={[0, -0.6, 0]} material={wood} castShadow>
        <boxGeometry args={[1.3, 3.4, 0.15]} />
      </mesh>

      {/* Gatehouse roof */}
      <mesh position={[0, 8.2, 0]} material={stoneMaterial('#5c4a3a')} castShadow>
        <coneGeometry args={[4.5, 2, 4]} />
      </mesh>

      <Torch position={[-3.2, 4, 1.8]} />
      <Torch position={[3.2, 4, 1.8]} />
    </group>
  )
}

function Keep({ position }: { position: [number, number, number] }) {
  const stone = stoneMaterial('#9a9288')
  const darkStone = stoneMaterial('#7a7268')

  return (
    <group position={position}>
      {/* Main keep body */}
      <mesh position={[0, 6, 0]} material={stone} castShadow receiveShadow>
        <boxGeometry args={[10, 12, 10]} />
      </mesh>
      {/* Upper section */}
      <mesh position={[0, 13, 0]} material={darkStone} castShadow receiveShadow>
        <boxGeometry args={[8, 4, 8]} />
      </mesh>
      {/* Keep roof */}
      <mesh position={[0, 16.5, 0]} material={stoneMaterial('#4a3a2e')} castShadow>
        <coneGeometry args={[6, 3.5, 4]} />
      </mesh>
      {/* Banner pole */}
      <mesh position={[0, 18, 0]} material={woodMaterial('#4a3528')}>
        <cylinderGeometry args={[0.06, 0.06, 3, 6]} />
      </mesh>
      <mesh position={[0.8, 19, 0]} rotation={[0, 0, -0.2]} material={bannerMaterial()}>
        <planeGeometry args={[1.4, 1]} />
      </mesh>
      {/* Windows */}
      {[
        [-3, 8, 5.05],
        [3, 8, 5.05],
        [0, 10, 5.05],
        [-5.05, 8, 0],
        [5.05, 8, 0],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} material={emissiveWindowMaterial()}>
          <boxGeometry args={[0.8, 1.2, 0.1]} />
        </mesh>
      ))}
    </group>
  )
}

function Drawbridge({ position }: { position: [number, number, number] }) {
  const wood = woodMaterial('#5c4030')
  const iron = metalMaterial('#555', 0.5)

  return (
    <group position={position} rotation={[-0.15, 0, 0]}>
      <mesh material={wood} castShadow receiveShadow>
        <boxGeometry args={[4, 0.2, 5]} />
      </mesh>
      {[-1.8, 1.8].map((x) => (
        <mesh key={x} position={[x, 0.5, -2.4]} material={iron}>
          <cylinderGeometry args={[0.04, 0.04, 1.2, 6]} />
        </mesh>
      ))}
    </group>
  )
}

export function Castle() {
  const wallCorners = useMemo(() => [
    [-14, -14], [14, -14], [14, 14], [-14, 14],
  ] as [number, number][], [])

  return (
    <group>
      {/* Walkways for guards to stand on */}
      <Walkway start={[-14, -14]} end={[14, -14]} y={SURFACES.outerWallTop + 0.08} width={1.5} />
      <Walkway start={[14, -14]} end={[14, 14]} y={SURFACES.outerWallTop + 0.08} width={1.5} />
      <Walkway start={[14, 14]} end={[-14, 14]} y={SURFACES.outerWallTop + 0.08} width={1.5} />
      <Walkway start={[-14, 14]} end={[-14, -14]} y={SURFACES.outerWallTop + 0.08} width={1.5} />
      <Walkway start={[-6, -2]} end={[6, -2]} y={SURFACES.innerWallTop + 0.08} width={1.2} />
      <Walkway start={[6, -2]} end={[6, 8]} y={SURFACES.innerWallTop + 0.08} width={1.2} />
      <Walkway start={[6, 8]} end={[-6, 8]} y={SURFACES.innerWallTop + 0.08} width={1.2} />
      <Walkway start={[-6, 8]} end={[-6, -2]} y={SURFACES.innerWallTop + 0.08} width={1.2} />
      {/* Gatehouse platform */}
      <mesh position={[0, SURFACES.gatehouseWalkway + 0.08, CASTLE_LAYOUT.gatehouse.z]} material={stoneMaterial('#8a8278')} receiveShadow>
        <boxGeometry args={[7, 0.15, 3.2]} />
      </mesh>
      {/* Keep roof platform */}
      <mesh position={[0, SURFACES.keepRoof + 0.08, CASTLE_LAYOUT.keep.z]} material={stoneMaterial('#9a9288')} receiveShadow>
        <boxGeometry args={[10.2, 0.15, 10.2]} />
      </mesh>

      {/* Corner towers */}
      {wallCorners.map(([x, z], i) => (
        <Tower key={i} position={[x, 0, z]} height={9 + (i % 2) * 1.5} radius={2.4} />
      ))}

      {/* Walls connecting towers */}
      <Wall start={[-14, -14]} end={[14, -14]} height={5.5} />
      <Wall start={[14, -14]} end={[14, 14]} height={5.5} />
      <Wall start={[14, 14]} end={[-14, 14]} height={5.5} />
      <Wall start={[-14, 14]} end={[-14, -14]} height={5.5} />

      {/* Gate on south wall */}
      <Gatehouse position={[0, 0, -14]} />

      {/* Drawbridge over moat */}
      <Drawbridge position={[0, 0.1, -18]} />

      {/* Inner keep */}
      <Keep position={[0, 0, 4]} />

      {/* Inner courtyard walls */}
      <Wall start={[-6, -2]} end={[6, -2]} height={3.5} thickness={1} />
      <Wall start={[6, -2]} end={[6, 8]} height={3.5} thickness={1} />
      <Wall start={[6, 8]} end={[-6, 8]} height={3.5} thickness={1} />
      <Wall start={[-6, 8]} end={[-6, -2]} height={3.5} thickness={1} />

      {/* Courtyard well */}
      <group position={[3, 0, 2]}>
        <mesh position={[0, 0.5, 0]} material={stoneMaterial('#7a7268')} castShadow>
          <cylinderGeometry args={[0.8, 0.9, 1, 12]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} material={darkMaterial('#1a2535')}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 12]} />
        </mesh>
      </group>

      {/* Stables hint */}
      <mesh position={[-8, 1.5, -6]} material={stoneMaterial('#8a8278')} castShadow receiveShadow>
        <boxGeometry args={[5, 3, 4]} />
      </mesh>
      <mesh position={[-8, 3.2, -6]} material={stoneMaterial('#5c4a3a')} castShadow>
        <boxGeometry args={[5.5, 0.4, 4.5]} />
      </mesh>
    </group>
  )
}
