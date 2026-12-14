import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, type Group } from 'three'
import { cn } from '@/lib/cn'
import type { Tech } from '@/data/techStack'
import { pinElement } from './projection'
import type { ElementListRef, PointerRef } from './types'

const TILT_X = 0.32
const TILT_Z = -0.18

type Props = {
  items: Tech[]
  radius?: number
  pointer: PointerRef
  reduced: boolean
  /** The DOM cards rendered by <FloatingIconCards>, one per item. */
  cards: ElementListRef
  /** Camera distance, used to scale cards with perspective. */
  cameraDistance: number
}

/**
 * Inside the canvas: moves invisible anchors around a tilted orbit and pins
 * the matching DOM card to each one. Cards fade and drop behind the centre
 * glyph while they pass behind the sphere.
 */
export function FloatingIcons({ items, radius = 2.2, pointer, reduced, cards, cameraDistance }: Props) {
  const orbit = useRef<Group>(null)
  const anchors = useRef<Array<Group | null>>([])
  const angle = useRef(0)
  const count = items.length

  useFrame((state, delta) => {
    if (!reduced) angle.current += delta * 0.18
    const t = reduced ? 0 : state.clock.elapsedTime

    if (orbit.current && !reduced) {
      orbit.current.rotation.x = MathUtils.damp(orbit.current.rotation.x, TILT_X - pointer.current.y * 0.12, 3, delta)
      orbit.current.rotation.y = MathUtils.damp(orbit.current.rotation.y, pointer.current.x * 0.2, 3, delta)
    }

    for (let i = 0; i < count; i++) {
      const anchor = anchors.current[i]
      const card = cards.current[i]
      if (!anchor || !card) continue
      const theta = angle.current + (i / count) * Math.PI * 2
      anchor.position.set(Math.cos(theta) * radius, Math.sin(t * 1.1 + i * 1.7) * 0.12, Math.sin(theta) * radius)
      anchor.updateWorldMatrix(true, false)

      pinElement(anchor, card, state.camera, state.size, { refDistance: cameraDistance, fadeRadius: radius })
    }
  })

  return (
    <group ref={orbit} rotation={[TILT_X, 0, TILT_Z]}>
      {/* Faint orbit path */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.004, 8, 200]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.25} depthWrite={false} toneMapped={false} />
      </mesh>
      {items.map((tech, i) => (
        <group
          key={tech.name}
          ref={(el) => {
            anchors.current[i] = el
          }}
        />
      ))}
    </group>
  )
}

/** Outside the canvas: the technology cards themselves (crisp DOM text). */
export function FloatingIconCards({ items, cards, compact }: { items: Tech[]; cards: ElementListRef; compact: boolean }) {
  return (
    <>
      {items.map((tech, i) => {
        const Icon = tech.icon
        return (
          <div
            key={tech.name}
            ref={(el) => {
              cards.current[i] = el
            }}
            className="absolute top-0 left-0 opacity-0 will-change-transform"
          >
            <div className="animate-orbit-in" style={{ animationDelay: `${0.6 + i * 0.12}s` }}>
              <div
                className={cn(
                  'flex items-center gap-2 rounded-2xl border bg-navy-900/80 font-medium whitespace-nowrap text-white',
                  compact ? 'py-1.5 pr-3 pl-1.5 text-xs' : 'py-2 pr-4 pl-2 text-sm',
                  tech.tone === 'blue' ? 'border-electric-400/30 shadow-glow-blue' : 'border-plasma-400/30 shadow-glow-purple',
                )}
              >
                <span
                  className={cn(
                    'flex items-center justify-center rounded-xl',
                    compact ? 'size-6' : 'size-8',
                    tech.tone === 'blue' ? 'bg-electric-500/15 text-electric-300' : 'bg-plasma-500/15 text-plasma-300',
                  )}
                >
                  <Icon className={compact ? 'size-3.5' : 'size-4'} />
                </span>
                {tech.name}
              </div>
            </div>
          </div>
        )
      })}
    </>
  )
}
