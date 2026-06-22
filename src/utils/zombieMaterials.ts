import * as THREE from 'three'

const cache = new Map<string, THREE.MeshStandardMaterial>()

function mat(key: string, props: THREE.MeshStandardMaterialParameters) {
  if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial(props))
  return cache.get(key)!
}

export const zombieMats = {
  decayedSkin: () =>
    mat('z-skin', {
      color: '#7a8a62',
      roughness: 0.88,
      emissive: '#2a3a18',
      emissiveIntensity: 0.18,
    }),
  rottenFlesh: () =>
    mat('z-rot', {
      color: '#4a5a3a',
      roughness: 0.92,
      emissive: '#1a2010',
      emissiveIntensity: 0.1,
    }),
  bone: () =>
    mat('z-bone', { color: '#c8c0a8', roughness: 0.65, metalness: 0.05 }),
  driedBlood: () =>
    mat('z-blood', {
      color: '#6a1515',
      roughness: 0.75,
      emissive: '#3a0505',
      emissiveIntensity: 0.35,
    }),
  tornCloth: () => mat('z-cloth', { color: '#2a2c28', roughness: 0.96 }),
  raggedCoat: () => mat('z-coat', { color: '#3a3228', roughness: 0.94 }),
  eyeGlow: () =>
    mat('z-eye', {
      color: '#ff3300',
      emissive: '#ff1100',
      emissiveIntensity: 1.4,
    }),
  hair: () => mat('z-hair', { color: '#1a1814', roughness: 0.98 }),
  boot: () => mat('z-boot', { color: '#1e1c18', roughness: 0.9 }),
}
