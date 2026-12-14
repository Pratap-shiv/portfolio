import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, PerformanceMonitor } from '@react-three/drei'
import { JavaMark } from '@/components/icons/JavaMark'
import { orbitingTech } from '@/data/techStack'
import { FloatingIconCards, FloatingIcons } from './FloatingIcons'
import { JavaSphere } from './JavaSphere'
import { ParticleBackground } from './ParticleBackground'
import type { SceneQuality } from './types'

type Props = SceneQuality & {
  /** False while off-screen: rendering pauses completely. */
  active: boolean
}

/**
 * Hero 3D scene. Everything is procedural (no model or font downloads).
 * Loaded lazily from the Hero so three.js stays out of the main bundle.
 *
 * Text (tech cards, centre glyph) is plain DOM layered over the canvas and
 * positioned every frame from the 3D scene, so it stays crisp and accessible
 * to styling without extra React roots.
 */
export default function JavaScene({ active, compact, reduced }: Props) {
  const cameraDistance = compact ? 8.4 : 7.6

  // Full resolution by default; drops to 1x only if this device cannot hold
  // the frame rate, and returns when it recovers. Desktop quality is untouched
  // on capable hardware.
  const maxDpr = compact ? 1.5 : 1.75
  const [dpr, setDpr] = useState(maxDpr)

  // Pointer position over the whole window, so the scene reacts even
  // when the cursor is over the hero text rather than the canvas.
  const pointer = useRef({ x: 0, y: 0 })
  const glyph = useRef<HTMLDivElement>(null)
  const cards = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    // No pointer tracking while the scene is static or off-screen.
    if (reduced || !active) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, active])

  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, dpr]}
        camera={{ position: [0, 0, cameraDistance], fov: 40 }}
        gl={{ antialias: true, alpha: true, stencil: false, powerPreference: 'high-performance' }}
        frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
        style={{ touchAction: 'pan-y' }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} flipflops={3} onFallback={() => setDpr(1)} />

        <ParticleBackground count={compact ? 320 : 800} pointer={pointer} reduced={reduced} />

        <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.15} floatIntensity={0.5} floatingRange={[-0.08, 0.08]}>
          <JavaSphere pointer={pointer} reduced={reduced} glyph={glyph} cameraDistance={cameraDistance} />
        </Float>

        <FloatingIcons
          items={orbitingTech}
          radius={compact ? 1.95 : 2.0}
          pointer={pointer}
          reduced={reduced}
          cards={cards}
          cameraDistance={cameraDistance}
        />
      </Canvas>

      {/* DOM layer positioned by the scene */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
        <div
          ref={glyph}
          className="absolute top-0 left-0 z-2 opacity-0 drop-shadow-[0_0_14px_rgb(56_189_248/0.85)] will-change-transform"
        >
          <JavaMark gradient className={compact ? 'size-9' : 'size-12'} strokeWidth={1.5} />
        </div>
        <FloatingIconCards items={orbitingTech} cards={cards} compact={compact} />
      </div>
    </div>
  )
}
