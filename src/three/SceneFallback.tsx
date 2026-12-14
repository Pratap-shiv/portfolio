/** Static stand-in for the 3D scene when WebGL is unavailable. */
export function SceneFallback() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-48 rounded-full bg-[radial-gradient(circle_at_35%_30%,#7dd3fc_0%,#3b82f6_28%,#7c3aed_62%,#0b1026_100%)] opacity-80 shadow-glow-purple sm:size-60">
        <div className="absolute -inset-8 rounded-full border border-electric-400/20" />
        <div className="absolute -inset-16 rounded-full border border-plasma-400/10" />
      </div>
    </div>
  )
}
