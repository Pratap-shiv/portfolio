import type { RefObject } from 'react'

/** Normalised pointer position over the whole window: x and y in [-1, 1], y up. */
export type PointerRef = RefObject<{ x: number; y: number }>

/** DOM elements (outside the canvas) that 3D objects position each frame. */
export type ElementRef = RefObject<HTMLDivElement | null>
export type ElementListRef = RefObject<Array<HTMLDivElement | null>>

export type SceneQuality = {
  /** Small screens: fewer particles, smaller orbit, lower pixel ratio. */
  compact: boolean
  /** prefers-reduced-motion: no auto motion, no pointer follow. */
  reduced: boolean
}
