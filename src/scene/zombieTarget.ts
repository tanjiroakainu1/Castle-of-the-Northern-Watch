import * as THREE from 'three'
import { ZOMBIE_PATH, zombieGroundPosition } from './castleLayout'

/** Shared zombie world position — updated each frame by the Zombie component. */
export const zombiePosition = new THREE.Vector3(
  ...zombieGroundPosition(ZOMBIE_PATH.waypoints[0][0], ZOMBIE_PATH.waypoints[0][1]),
)
zombiePosition.y += 1.45
