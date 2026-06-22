import { useEffect, useState } from 'react'
import {
  detectDeviceProfile,
  downgradeTier,
  getQualitySettings,
  upgradeTier,
  type QualitySettings,
  type QualityTier,
} from './useDeviceProfile'

export function useQualitySettings() {
  const [tier, setTier] = useState<QualityTier>(() => detectDeviceProfile().tier)
  const [settings, setSettings] = useState<QualitySettings>(() =>
    getQualitySettings(detectDeviceProfile().tier),
  )

  useEffect(() => {
    const sync = () => {
      const profile = detectDeviceProfile()
      setTier(profile.tier)
      setSettings(getQualitySettings(profile.tier))
    }

    sync()
    window.addEventListener('resize', sync)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', sync)

    return () => {
      window.removeEventListener('resize', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])

  const onDecline = () => {
    setTier((prev) => {
      const next = downgradeTier(prev)
      setSettings(getQualitySettings(next))
      return next
    })
  }

  const onIncline = () => {
    setTier((prev) => {
      const baseline = detectDeviceProfile().tier
      const next = upgradeTier(prev)
      const capped =
        baseline === 'low'
          ? 'low'
          : baseline === 'medium' && next === 'high'
            ? 'medium'
            : next
      setSettings(getQualitySettings(capped))
      return capped
    })
  }

  return { settings, tier, onDecline, onIncline }
}

export function usePageVisibility() {
  const [visible, setVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  )

  useEffect(() => {
    const handler = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [])

  return visible
}
