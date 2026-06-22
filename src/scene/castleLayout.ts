/**
 * Single source of truth for castle geometry — keep character Y positions in sync.
 */
export const CASTLE_LAYOUT = {
  outerWall: { height: 5.5, thickness: 1.4, halfThickness: 0.7 },
  innerWall: { height: 3.5, thickness: 1.0, halfThickness: 0.5 },
  perimeter: { x: 14, z: 14 },
  gatehouse: { z: -14, walkwayY: 7.5 },
  keep: { z: 4, mainTopY: 12 },
  innerCourtyard: { southZ: -2 },
} as const

const WALKWAY = { pad: 0.08, thickness: 0.15 } as const

/** Top of a walkable platform mesh */
export function walkSurface(wallTop: number): number {
  return wallTop + WALKWAY.pad + WALKWAY.thickness / 2
}

export const SURFACES = {
  ground: 0,
  outerWallTop: CASTLE_LAYOUT.outerWall.height,
  innerWallTop: CASTLE_LAYOUT.innerWall.height,
  gatehouseWalkway: CASTLE_LAYOUT.gatehouse.walkwayY,
  keepRoof: CASTLE_LAYOUT.keep.mainTopY,
} as const

export const STAND = {
  outerWall: walkSurface(SURFACES.outerWallTop),
  innerWall: walkSurface(SURFACES.innerWallTop),
  gatehouse: walkSurface(SURFACES.gatehouseWalkway),
  keepRoof: walkSurface(SURFACES.keepRoof),
  ground: SURFACES.ground,
} as const

/** Local Y of the lowest mesh point — group Y + footOffset = surface Y */
export const FOOT_OFFSET = {
  guard: 0.02,
  watcher: 0.13,
  zombie: 0.0,
} as const

export function onSurface(
  x: number,
  surfaceY: number,
  z: number,
  footOffset: number,
): [number, number, number] {
  return [x, surfaceY - footOffset, z]
}

const { halfThickness: outerHalf } = CASTLE_LAYOUT.outerWall
const { halfThickness: innerHalf } = CASTLE_LAYOUT.innerWall
const { x: px, z: pz } = CASTLE_LAYOUT.perimeter

/** Inner edge of outer perimeter wall (walkway side facing courtyard) */
export const OUTER_WALKWAY = {
  south: { y: STAND.outerWall, z: -pz + outerHalf },
  north: { y: STAND.outerWall, z: pz - outerHalf },
  east: { y: STAND.outerWall, x: px - outerHalf },
  west: { y: STAND.outerWall, x: -px + outerHalf },
} as const

/** Inner edge of inner courtyard walls */
export const INNER_WALKWAY = {
  south: { y: STAND.innerWall, z: CASTLE_LAYOUT.innerCourtyard.southZ + innerHalf },
  north: { y: STAND.innerWall, z: 8 - innerHalf },
  east: { y: STAND.innerWall, x: 6 - innerHalf },
  west: { y: STAND.innerWall, x: -6 + innerHalf },
} as const

export const WALL_GUARDS = [
  { position: onSurface(-10, OUTER_WALKWAY.south.y, OUTER_WALKWAY.south.z, FOOT_OFFSET.guard), rotation: Math.PI, variant: 'spear' as const },
  { position: onSurface(-5, OUTER_WALKWAY.south.y, OUTER_WALKWAY.south.z, FOOT_OFFSET.guard), rotation: Math.PI, variant: 'crossbow' as const },
  { position: onSurface(5, OUTER_WALKWAY.south.y, OUTER_WALKWAY.south.z, FOOT_OFFSET.guard), rotation: Math.PI, variant: 'sword' as const },
  { position: onSurface(10, OUTER_WALKWAY.south.y, OUTER_WALKWAY.south.z, FOOT_OFFSET.guard), rotation: Math.PI, variant: 'spear' as const },
  { position: onSurface(OUTER_WALKWAY.west.x, OUTER_WALKWAY.west.y, -8, FOOT_OFFSET.guard), rotation: Math.PI / 2, variant: 'spear' as const },
  { position: onSurface(OUTER_WALKWAY.east.x, OUTER_WALKWAY.east.y, -8, FOOT_OFFSET.guard), rotation: -Math.PI / 2, variant: 'crossbow' as const },
  { position: onSurface(OUTER_WALKWAY.west.x, OUTER_WALKWAY.west.y, 8, FOOT_OFFSET.guard), rotation: Math.PI / 2, variant: 'sword' as const },
  { position: onSurface(OUTER_WALKWAY.east.x, OUTER_WALKWAY.east.y, 8, FOOT_OFFSET.guard), rotation: -Math.PI / 2, variant: 'spear' as const },
]

export const WATCHERS = [
  { position: onSurface(-2.5, STAND.gatehouse, -13.0, FOOT_OFFSET.watcher), variant: 'guard' as const },
  { position: onSurface(2.5, STAND.gatehouse, -13.0, FOOT_OFFSET.watcher), variant: 'guard' as const },
  { position: onSurface(0, STAND.gatehouse, -12.7, FOOT_OFFSET.watcher), variant: 'noble' as const },
  { position: onSurface(-4, INNER_WALKWAY.south.y, INNER_WALKWAY.south.z, FOOT_OFFSET.watcher), variant: 'villager' as const },
  { position: onSurface(4, INNER_WALKWAY.south.y, INNER_WALKWAY.south.z, FOOT_OFFSET.watcher), variant: 'villager' as const },
  { position: onSurface(-2, INNER_WALKWAY.south.y, INNER_WALKWAY.south.z, FOOT_OFFSET.watcher), variant: 'villager' as const },
  { position: onSurface(2, INNER_WALKWAY.south.y, INNER_WALKWAY.south.z, FOOT_OFFSET.watcher), variant: 'villager' as const },
  { position: onSurface(0, STAND.keepRoof, CASTLE_LAYOUT.keep.z, FOOT_OFFSET.watcher), variant: 'noble' as const },
  { position: onSurface(-3, STAND.keepRoof, CASTLE_LAYOUT.keep.z + 0.5, FOOT_OFFSET.watcher), variant: 'villager' as const },
  { position: onSurface(3, STAND.keepRoof, CASTLE_LAYOUT.keep.z + 0.5, FOOT_OFFSET.watcher), variant: 'villager' as const },
  { position: onSurface(INNER_WALKWAY.west.x, INNER_WALKWAY.west.y, 3, FOOT_OFFSET.watcher), variant: 'guard' as const },
  { position: onSurface(INNER_WALKWAY.east.x, INNER_WALKWAY.east.y, 3, FOOT_OFFSET.watcher), variant: 'guard' as const },
]

/** Snowy patrol loop outside the south gate — zombie roams this path */
export const ZOMBIE_PATH = {
  surfaceY: 0.01,
  speed: 0.85,
  scale: 1.35,
  waypoints: [
    [0, -30],
    [-7, -28],
    [-7, -23],
    [-3, -19],
    [3, -19],
    [7, -23],
    [7, -28],
  ] as [number, number][],
} as const

export function zombieGroundPosition(x: number, z: number): [number, number, number] {
  return onSurface(x, ZOMBIE_PATH.surfaceY, z, FOOT_OFFSET.zombie)
}
