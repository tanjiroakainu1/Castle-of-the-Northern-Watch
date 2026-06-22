import { Suspense, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  ContactShadows,
  PerspectiveCamera,
  PerformanceMonitor,
  AdaptiveDpr,
  AdaptiveEvents,
} from '@react-three/drei'
import { Castle } from './Castle'
import { Guard } from './Guard'
import { Environment } from './Environment'
import { Zombie } from './Zombie'
import { Watcher } from './Watcher'
import { SnowStorm } from './SnowStorm'
import { useQualitySettings, usePageVisibility } from '../hooks/useQualitySettings'
import { detectDeviceProfile } from '../hooks/useDeviceProfile'
import type { QualitySettings } from '../hooks/useDeviceProfile'
import * as THREE from 'three'

import { WALL_GUARDS, WATCHERS } from '../scene/castleLayout'
function SceneLighting({ shadowMapSize }: { shadowMapSize: number }) {
  return (
    <>
      <ambientLight intensity={0.18} color="#a8b8c8" />
      <hemisphereLight args={['#b8c8d8', '#4a5a48', 0.35]} />
      <directionalLight
        position={[15, 30, 20]}
        intensity={0.55}
        color="#c8d4e0"
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-far={120}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-25, 12, -10]} intensity={0.15} color="#7088a0" />
    </>
  )
}

function ResponsiveCamera() {
  const { camera, size } = useThree()
  const isPortrait = size.height > size.width

  useEffect(() => {
    if (isPortrait) {
      camera.position.set(20, 15, 24)
    } else {
      camera.position.set(28, 18, 32)
    }
    camera.updateProjectionMatrix()
  }, [camera, isPortrait])

  return (
    <PerspectiveCamera makeDefault fov={isPortrait ? 50 : 45} near={0.1} far={500} />
  )
}

function SceneContent({ settings }: { settings: QualitySettings }) {
  const { isMobile, isTouch } = detectDeviceProfile()

  return (
    <>
      <ResponsiveCamera />
      <SceneLighting shadowMapSize={settings.shadowMapSize} />
      <SnowStorm count={settings.snowCount} />
      <Zombie />
      <Suspense fallback={null}>
        <Environment cloudCount={settings.cloudCount} />
        <Castle />
        {WALL_GUARDS.map((guard, i) => (
          <Guard key={`wall-${i}`} {...guard} watchZombie />
        ))}
        {WATCHERS.map((watcher, i) => (
          <Watcher key={`watch-${i}`} {...watcher} />
        ))}
      </Suspense>
      {settings.contactShadows && (
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.35}
          scale={50}
          blur={2.5}
          far={20}
          color="#2a3040"
          frames={isMobile ? 1 : Infinity}
        />
      )}
      <OrbitControls
        enablePan={!isMobile}
        enableZoom
        enableRotate
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={isTouch ? 0.6 : 0.8}
        zoomSpeed={isTouch ? 0.8 : 1}
        minDistance={isMobile ? 10 : 12}
        maxDistance={isMobile ? 55 : 70}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 2, -22]}
        autoRotate={settings.autoRotate}
        autoRotateSpeed={0.25}
        touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }}
      />
    </>
  )
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#555" wireframe />
    </mesh>
  )
}

export function CastleScene() {
  const { settings, onDecline, onIncline } = useQualitySettings()
  const visible = usePageVisibility()
  const { isMobile } = detectDeviceProfile()

  return (
    <Canvas
      shadows={settings.shadows}
      dpr={settings.dpr}
      frameloop={visible ? 'always' : 'never'}
      performance={{ min: 0.5, max: 1, debounce: 200 }}
      gl={{
        antialias: settings.antialias,
        powerPreference: isMobile ? 'default' : 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.95,
      }}
      onCreated={({ scene, gl }) => {
        scene.fog = new THREE.FogExp2('#8a96a8', 0.018)
        scene.background = new THREE.Color('#7a8898')
        gl.setPixelRatio(Math.min(window.devicePixelRatio, settings.dpr[1]))
      }}
      style={{ width: '100%', height: '100%', touchAction: 'none' }}
    >
      <PerformanceMonitor flipflops={3} onDecline={onDecline} onIncline={onIncline}>
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={<LoadingFallback />}>
          <SceneContent settings={settings} />
        </Suspense>
      </PerformanceMonitor>
    </Canvas>
  )
}
