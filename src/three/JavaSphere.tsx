import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { AdditiveBlending, Color, IcosahedronGeometry, MathUtils, type Group, type ShaderMaterial } from 'three'
import { gsap } from '@/lib/gsap'
import { pinElement } from './projection'
import { radialTexture } from './textures'
import type { ElementRef, PointerRef } from './types'

type Props = {
  pointer: PointerRef
  reduced: boolean
  /** DOM glyph pinned to the sphere's centre. */
  glyph: ElementRef
  cameraDistance: number
}

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    vPos = position;
    gl_Position = projectionMatrix * mv;
  }
`

// Dark glassy core with a blue→purple gradient, drifting latitude bands
// and a bright fresnel rim that intensifies on hover.
const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform vec3 uBlue;
  uniform vec3 uPurple;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.4);
    float mixer = smoothstep(-1.0, 1.0, vPos.y + 0.35 * sin(uTime * 0.4 + vPos.x * 2.0));
    vec3 base = mix(uBlue, uPurple, mixer);
    float bands = 0.5 + 0.5 * sin(vPos.y * 14.0 - uTime * 0.9);
    vec3 core = base * (0.10 + 0.08 * bands);
    vec3 rim = base * fresnel * (1.4 + 0.9 * uHover);
    gl_FragColor = vec4(core + rim, 1.0);
    #include <colorspace_fragment>
  }
`

/** The central "Java" sphere: shader core, wireframe shell, node points, rings and halo. */
export function JavaSphere({ pointer, reduced, glyph, cameraDistance }: Props) {
  const entrance = useRef<Group>(null)
  const tilt = useRef<Group>(null)
  const spin = useRef<Group>(null)
  const shell = useRef<Group>(null)
  const rings = useRef<Group>(null)

  const hovered = useRef(false)
  const autoRotation = useRef(0)
  const burst = useRef({ value: 0 })

  const material = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uBlue: { value: new Color('#3b82f6') },
      uPurple: { value: new Color('#8b5cf6') },
    }),
    [],
  )

  // One geometry shared by the wireframe shell and its glowing nodes.
  const shellGeometry = useMemo(() => new IcosahedronGeometry(1.32, 1), [])
  useEffect(() => () => shellGeometry.dispose(), [shellGeometry])

  const halo = useMemo(
    () => radialTexture('halo', [[0, 'rgba(255,255,255,0.9)'], [0.3, 'rgba(255,255,255,0.25)'], [1, 'rgba(255,255,255,0)']], 256),
    [],
  )

  // Entrance: grow in from a smaller scale.
  useEffect(() => {
    const group = entrance.current
    if (!group || reduced) return
    const tween = gsap.from(group.scale, { x: 0.5, y: 0.5, z: 0.5, duration: 1.8, ease: 'expo.out', delay: 0.15 })
    return () => {
      tween.kill()
      group.scale.set(1, 1, 1)
    }
  }, [reduced])

  useFrame((state, delta) => {
    const u = material.current?.uniforms
    if (!u) return
    u.uTime.value = state.clock.elapsedTime
    u.uHover.value = MathUtils.damp(u.uHover.value, hovered.current ? 1 : 0, 6, delta)

    if (!reduced) autoRotation.current += delta * 0.25

    if (tilt.current && !reduced) {
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, -pointer.current.y * 0.35, 3, delta)
      tilt.current.rotation.y = MathUtils.damp(tilt.current.rotation.y, pointer.current.x * 0.5, 3, delta)
    }
    if (spin.current) {
      spin.current.rotation.y = autoRotation.current + burst.current.value
      const s = 1 + u.uHover.value * 0.05
      spin.current.scale.setScalar(s)
    }
    if (shell.current) {
      shell.current.rotation.y = -autoRotation.current * 0.6
      shell.current.rotation.x = autoRotation.current * 0.2
    }
    if (rings.current) rings.current.rotation.z = autoRotation.current * 0.4

    if (tilt.current && glyph.current) {
      pinElement(tilt.current, glyph.current, state.camera, state.size, { refDistance: cameraDistance, perspective: 1 })
    }
  })

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    hovered.current = true
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    hovered.current = false
    document.body.style.cursor = ''
  }
  // Click / tap: a quick extra spin.
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (reduced) return
    gsap.to(burst.current, { value: burst.current.value + Math.PI * 2, duration: 1.6, ease: 'expo.out' })
  }
  useEffect(() => () => void (document.body.style.cursor = ''), [])

  return (
    <group ref={entrance}>
      {/* Soft additive halo behind the sphere */}
      <sprite position={[0, 0, -0.6]} scale={[5.2, 5.2, 1]}>
        <spriteMaterial map={halo} color="#3b82f6" transparent opacity={0.55} depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
      </sprite>
      <sprite position={[0.35, -0.25, -0.8]} scale={[4.2, 4.2, 1]}>
        <spriteMaterial map={halo} color="#8b5cf6" transparent opacity={0.45} depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
      </sprite>

      <group ref={tilt}>
        <group ref={spin}>
          <mesh onPointerOver={onOver} onPointerOut={onOut} onClick={onClick}>
            <sphereGeometry args={[1, 64, 64]} />
            <shaderMaterial
              ref={material}
              uniforms={uniforms}
              vertexShader={vertexShader}
              fragmentShader={fragmentShader}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Wireframe shell with glowing nodes: a nod to connected services */}
        <group ref={shell}>
          <mesh geometry={shellGeometry}>
            <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.22} depthWrite={false} toneMapped={false} />
          </mesh>
          <points geometry={shellGeometry}>
            <pointsMaterial color="#7dd3fc" size={0.06} sizeAttenuation transparent opacity={0.9} depthWrite={false} toneMapped={false} />
          </points>
        </group>

        {/* Thin orbit rings */}
        <group ref={rings}>
          <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
            <torusGeometry args={[1.62, 0.006, 8, 160]} />
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.7} toneMapped={false} />
          </mesh>
          <mesh rotation={[Math.PI / 1.8, -0.5, 0.4]}>
            <torusGeometry args={[1.78, 0.004, 8, 160]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} toneMapped={false} />
          </mesh>
        </group>

      </group>
    </group>
  )
}
