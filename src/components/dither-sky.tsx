import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../lib/dither/motion'
import { ditherMaskStyle } from '../lib/dither/pattern'
import { DitherShader, type DitherUniforms } from '../lib/dither/shader'

const skyPalette = ['--dither-paper', '--dither-shadow', '--dither-mist', '--dither-ink'] as const
const fallbackMask = ditherMaskStyle(0.34, { matrix: 'bayer8', cell: 3 })
const idleUniforms = { cursor: [0.5, 0.5, 0] } as const

const skyField = `
float field(vec2 uv, vec2 res, float t) {
  float aspect = res.x / res.y;
  vec2 p = vec2((uv.x - 0.54) * aspect, uv.y);
  vec2 wind = vec2(t * 0.045, -t * 0.01);
  vec2 cursorOffset = (uv - cursor.xy) * vec2(aspect, 1.0);
  float cursorLight = cursor.z * exp(-dot(cursorOffset, cursorOffset) * 4.0);
  p -= cursorOffset * cursorLight * 0.12;

  // Stretch the lower layer along the horizon and let fine wisps move above it.
  vec2 air = p * vec2(0.85, 2.6) + wind;
  float curl = snoise(air * 0.8 + vec2(7.0, 3.0));
  float clouds = fbm(air + vec2(0.0, curl * 0.62));
  float wisps = fbm(p * vec2(2.6, 8.5) + wind * 1.65);
  float litMist = smoothstep(0.31, 0.75, clouds * 0.8 + wisps * 0.2);

  vec2 light = (p - vec2(0.0, 1.1)) * vec2(0.50, 1.3);
  float glow = exp(-dot(light, light) * 2.8);
  float fade = smoothstep(0.08, 0.86, uv.y);
  return ((0.21 + glow * 0.76) * litMist + cursorLight * (0.06 + 0.24 * litMist)) * fade;
}
`

export function DitherSky() {
  const [paused, setPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const animate = !paused && !reducedMotion
  const banner = useRef<HTMLDivElement>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const light = useRef({ x: 0.5, y: 0.5, strength: 0 })

  useEffect(() => {
    if (!animate) return

    const clear = () => {
      pointer.current = null
    }
    const move = (event: PointerEvent) => {
      pointer.current = event.pointerType === 'touch' ? null : { x: event.clientX, y: event.clientY }
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointercancel', clear)
    window.addEventListener('blur', clear)
    document.documentElement.addEventListener('pointerleave', clear)
    return () => {
      clear()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointercancel', clear)
      window.removeEventListener('blur', clear)
      document.documentElement.removeEventListener('pointerleave', clear)
    }
  }, [animate])

  function sampleUniforms(delta: number): DitherUniforms {
    const current = light.current
    if (reducedMotion) {
      current.strength = 0
      return idleUniforms
    }

    if (delta > 0) {
      const point = pointer.current
      const bounds = point ? banner.current?.getBoundingClientRect() : undefined
      const ease = 1 - Math.exp(-delta * 9)
      const inside = point && bounds && point.x >= bounds.left && point.x < bounds.right
        && point.y >= bounds.top && point.y < bounds.bottom

      if (inside) {
        const x = (point.x - bounds.left) / bounds.width
        const y = (bounds.bottom - point.y) / bounds.height
        const travel = current.strength < 0.01 ? 1 : ease
        current.x += (x - current.x) * travel
        current.y += (y - current.y) * travel
      }

      current.strength += ((inside ? 1 : 0) - current.strength) * ease
    }
    return { cursor: [current.x, current.y, current.strength] }
  }

  return (
    <>
      <div ref={banner} className="home-sky pointer-events-none absolute">
        <DitherShader
          className="absolute inset-0"
          field={skyField}
          palette={skyPalette}
          uniforms={idleUniforms}
          sampleUniforms={sampleUniforms}
          matrix="bayer8"
          cell={3}
          fps={18}
          stillTime={9}
          animate={animate}
          fallback={<div className="home-sky-fallback" style={fallbackMask} />}
        />
      </div>
      {!reducedMotion && (
        <button
          type="button"
          className="sky-toggle"
          aria-label={paused ? 'Play sky animation' : 'Pause sky animation'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      )}
    </>
  )
}
