import { MathUtils, Vector3, type Camera, type Object3D } from 'three'

const world = new Vector3()
const ndc = new Vector3()

export type PinOptions = {
  /** Camera distance at which the element is drawn at scale 1. */
  refDistance: number
  /** 0 = no perspective scaling, 1 = full perspective scaling. Default 0.6. */
  perspective?: number
  /**
   * Radius of the orbit the object moves on. When set, the element fades and
   * drops behind other overlay content while the object is on the far side.
   */
  fadeRadius?: number
}

/**
 * Pins a DOM element over a 3D object: projects the object's world position
 * to canvas pixels and writes transform / opacity / z-index onto the element.
 * Elements must sit in an overlay box the same size as the canvas, at top/left 0.
 */
export function pinElement(
  object: Object3D,
  element: HTMLElement,
  camera: Camera,
  size: { width: number; height: number },
  { refDistance, perspective = 0.6, fadeRadius }: PinOptions,
) {
  object.getWorldPosition(world)
  const scale = 1 + (refDistance / world.distanceTo(camera.position) - 1) * perspective
  ndc.copy(world).project(camera)
  const x = (ndc.x * 0.5 + 0.5) * size.width
  const y = (-ndc.y * 0.5 + 0.5) * size.height

  const style = element.style
  style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`

  if (fadeRadius) {
    const depth = MathUtils.clamp((world.z + fadeRadius) / (2 * fadeRadius), 0, 1)
    style.opacity = (0.25 + depth * 0.75).toFixed(3)
    style.zIndex = depth > 0.5 ? '3' : '1'
  } else {
    style.opacity = '1'
  }
}
