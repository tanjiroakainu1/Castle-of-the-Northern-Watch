import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SPREAD = 70
const HEIGHT = 45

interface SnowStormProps {
  count?: number
}

export function SnowStorm({ count = 10000 }: SnowStormProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const velocities = useRef<Float32Array | null>(null)
  const windTime = useRef(0)

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const vels = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * SPREAD * 2
      positions[i * 3 + 1] = Math.random() * HEIGHT
      positions[i * 3 + 2] = (Math.random() - 0.5) * SPREAD * 2

      vels[i * 3] = (Math.random() - 0.5) * 0.8
      vels[i * 3 + 1] = -(2.5 + Math.random() * 4)
      vels[i * 3 + 2] = (Math.random() - 0.5) * 0.5
    }

    velocities.current = vels
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count])

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#f0f4ff',
        size: count > 5000 ? 0.12 : 0.15,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    [count],
  )

  useFrame((_, delta) => {
    if (!pointsRef.current || !velocities.current) return

    windTime.current += delta
    const wind = Math.sin(windTime.current * 0.8) * 3
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
    const vels = velocities.current

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] += (vels[i3] + wind) * delta
      positions[i3 + 1] += vels[i3 + 1] * delta
      positions[i3 + 2] += vels[i3 + 2] * delta

      if (positions[i3 + 1] < 0) {
        positions[i3] = (Math.random() - 0.5) * SPREAD * 2
        positions[i3 + 1] = HEIGHT
        positions[i3 + 2] = (Math.random() - 0.5) * SPREAD * 2
      }

      if (positions[i3] > SPREAD) positions[i3] = -SPREAD
      if (positions[i3] < -SPREAD) positions[i3] = SPREAD
      if (positions[i3 + 2] > SPREAD) positions[i3 + 2] = -SPREAD
      if (positions[i3 + 2] < -SPREAD) positions[i3 + 2] = SPREAD
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />
}
