export type QualityTier = 'high' | 'medium' | 'low'

export interface DeviceProfile {
  isMobile: boolean
  isTouch: boolean
  isLowEnd: boolean
  prefersReducedMotion: boolean
  width: number
  tier: QualityTier
}

export interface QualitySettings {
  tier: QualityTier
  snowCount: number
  shadows: boolean
  shadowMapSize: number
  contactShadows: boolean
  dpr: [number, number]
  antialias: boolean
  autoRotate: boolean
  cloudCount: number
}

const TIER_SETTINGS: Record<QualityTier, Omit<QualitySettings, 'tier'>> = {
  high: {
    snowCount: 10000,
    shadows: true,
    shadowMapSize: 2048,
    contactShadows: true,
    dpr: [1, 2],
    antialias: true,
    autoRotate: true,
    cloudCount: 4,
  },
  medium: {
    snowCount: 4500,
    shadows: true,
    shadowMapSize: 1024,
    contactShadows: false,
    dpr: [1, 1.5],
    antialias: true,
    autoRotate: true,
    cloudCount: 3,
  },
  low: {
    snowCount: 1800,
    shadows: true,
    shadowMapSize: 512,
    contactShadows: false,
    dpr: [1, 1],
    antialias: false,
    autoRotate: false,
    cloudCount: 2,
  },
}

function detectTier(isMobile: boolean, isLowEnd: boolean): QualityTier {
  if (isMobile && isLowEnd) return 'low'
  if (isMobile || isLowEnd) return 'medium'
  return 'high'
}

export function detectDeviceProfile(): DeviceProfile {
  const width = typeof window !== 'undefined' ? window.innerWidth : 1280
  const isMobile =
    width < 768 ||
    /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry/i.test(
      typeof navigator !== 'undefined' ? navigator.userAgent : '',
    )
  const isTouch =
    typeof window !== 'undefined' &&
    ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency : 8
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  const isLowEnd = cores <= 4 || (memory !== undefined && memory <= 4)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const tier = prefersReducedMotion ? 'low' : detectTier(isMobile, isLowEnd)

  return { isMobile, isTouch, isLowEnd, prefersReducedMotion, width, tier }
}

export function getQualitySettings(tier: QualityTier): QualitySettings {
  return { tier, ...TIER_SETTINGS[tier] }
}

export function downgradeTier(tier: QualityTier): QualityTier {
  if (tier === 'high') return 'medium'
  if (tier === 'medium') return 'low'
  return 'low'
}

export function upgradeTier(tier: QualityTier): QualityTier {
  if (tier === 'low') return 'medium'
  if (tier === 'medium') return 'high'
  return 'high'
}
