import * as THREE from 'three'

const cache = new Map<string, THREE.MeshStandardMaterial>()

export function stoneMaterial(color = '#8a8278', roughness = 0.92): THREE.MeshStandardMaterial {
  const key = `stone:${color}:${roughness}`
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.02 }))
  }
  return cache.get(key)!
}

export function metalMaterial(color = '#6b6e75', roughness = 0.35): THREE.MeshStandardMaterial {
  const key = `metal:${color}:${roughness}`
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.85 }))
  }
  return cache.get(key)!
}

export function woodMaterial(color = '#4a3528'): THREE.MeshStandardMaterial {
  const key = `wood:${color}`
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.0 }))
  }
  return cache.get(key)!
}

export function clothMaterial(color = '#3d4a5c'): THREE.MeshStandardMaterial {
  const key = `cloth:${color}`
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0.0 }))
  }
  return cache.get(key)!
}

export function darkMaterial(color = '#1a1815'): THREE.MeshStandardMaterial {
  const key = `dark:${color}`
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 1 }))
  }
  return cache.get(key)!
}

export function emissiveWindowMaterial(
  color = '#1a1510',
  emissive = '#ff6a1a',
  intensity = 0.15,
): THREE.MeshStandardMaterial {
  const key = `window:${color}:${emissive}:${intensity}`
  if (!cache.has(key)) {
    cache.set(
      key,
      new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: intensity }),
    )
  }
  return cache.get(key)!
}

export function snowMaterial(color = '#e0e8f0'): THREE.MeshStandardMaterial {
  const key = `snow:${color}`
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.95 }))
  }
  return cache.get(key)!
}

export function bannerMaterial(color = '#6b1a1a'): THREE.MeshStandardMaterial {
  const key = `banner:${color}`
  if (!cache.has(key)) {
    cache.set(
      key,
      new THREE.MeshStandardMaterial({ color, roughness: 0.9, side: THREE.DoubleSide }),
    )
  }
  return cache.get(key)!
}
