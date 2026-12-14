import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, Color, MathUtils, type Points } from 'three'
import { radialTexture, seededRandom } from './textures'
import type { PointerRef } from './types'

type Props = {
  count?: number
  /** Particles are placed in a shell between these radii around the origin. */
  innerRadius?: number
  outerRadius?: number
  pointer: PointerRef
  reduced: boolean
}

const BLUE = new Color('#38bdf8')
const PURPLE = new Color('#a78bfa')

/** Slowly drifting field of soft glowing dots in blue and purple. */
export function ParticleBackground({ count = 800, innerRadius = 2.6, outerRadius = 7, pointer, reduced }: Props) {
  const ref = useRef<Points>(null)

  const { positions, colors } = useMemo(() => {
    const rand = seededRandom(1337)
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const c = new Color()
    for (let i = 0; i < count; i++) {
      // uniform direction on a sphere, radius inside the shell
      const u = rand() * 2 - 1
      const phi = rand() * Math.PI * 2
      const s = Math.sqrt(1 - u * u)
      const r = innerRadius + rand() * (outerRadius - innerRadius)
      positions.set([s * Math.cos(phi) * r, u * r * 0.8, s * Math.sin(phi) * r - 1], i * 3)
      c.copy(BLUE).lerp(PURPLE, rand()).multiplyScalar(0.6 + rand() * 0.6)
      colors.set([c.r, c.g, c.b], i * 3)
    }
    return { positions, colors }
  }, [count, innerRadius, outerRadius])

  const dot = useMemo(
    () => radialTexture('particle', [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.6)'], [1, 'rgba(255,255,255,0)']], 64),
    [],
  )

  useFrame((_, delta) => {
    const points = ref.current
    if (!points || reduced) return
    points.rotation.y += delta * 0.02
    // gentle parallax opposite to the pointer for depth
    points.position.x = MathUtils.damp(points.position.x, -pointer.current.x * 0.25, 2, delta)
    points.position.y = MathUtils.damp(points.position.y, -pointer.current.y * 0.15, 2, delta)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={dot}
        size={0.07}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}
