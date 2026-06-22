import { Suspense, lazy } from 'react'
import { detectDeviceProfile } from './hooks/useDeviceProfile'

const CastleScene = lazy(() =>
  import('./components/CastleScene').then((m) => ({ default: m.CastleScene })),
)

function SceneLoader() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#7a8898]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white/90" />
      <p className="font-inter text-sm text-white/80">Loading the Northern Watch…</p>
    </div>
  )
}

function App() {
  const { isTouch } = detectDeviceProfile()

  return (
    <div className="relative h-full w-full min-h-dvh">
      <Suspense fallback={<SceneLoader />}>
        <CastleScene />
      </Suspense>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] sm:p-6">
        <header className="pointer-events-auto max-w-[90vw] sm:max-w-none">
          <h1 className="font-cinzel text-2xl font-semibold tracking-wide text-white drop-shadow-lg sm:text-3xl md:text-4xl">
            Castle of the Northern Watch
          </h1>
          <p className="font-inter mt-1 max-w-lg text-xs text-white/80 sm:text-sm md:text-base">
            A lone undead shambles through the blizzard while sentries and villagers watch from the walls.
          </p>
        </header>

        <footer className="pointer-events-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="font-inter w-fit rounded-lg border border-white/10 bg-black/40 px-3 py-2.5 text-[11px] text-white/70 backdrop-blur-md sm:px-4 sm:py-3 sm:text-xs md:text-sm">
            <p className="font-medium text-white/90">Controls</p>
            <p className="mt-1 leading-relaxed">
              {isTouch
                ? 'One finger drag to orbit · Pinch to zoom'
                : 'Drag to orbit · Scroll to zoom · Right-click to pan'}
            </p>
          </div>
          <div className="font-inter w-fit rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-[11px] text-white/80 backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs md:text-sm">
            <span className="text-white/50">Developed by </span>
            <span className="font-medium text-white">Raminder Jangao</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
