import { useRef } from 'react'
import { useFrameLoop, usePrefersReducedMotion } from '../lib/dither/motion'

interface KoiProps {
  src: string
  width: number
  height: number
  upper: boolean
}

function SwimmingKoi({ src, width, height, upper }: KoiProps) {
  const lane = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const sprite = useRef<HTMLCanvasElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  useFrameLoop((time) => {
    const surface = canvas.current
    const source = image.current
    if (reducedMotion || !surface || !source?.naturalWidth) return

    const context = surface.getContext('2d')
    if (!context) return

    if (!sprite.current) {
      const pixels = document.createElement('canvas')
      pixels.width = width
      pixels.height = height
      const pixelsContext = pixels.getContext('2d')
      if (!pixelsContext) return
      pixelsContext.drawImage(source, 0, 0, width, height)
      sprite.current = pixels
    }

    const pixelSize = window.matchMedia('(min-width: 640px)').matches ? 3 : 2
    const columns = Math.round(surface.clientWidth / pixelSize)
    const rows = 96 / pixelSize
    if (columns <= width) return

    if (surface.width !== columns) surface.width = columns
    if (surface.height !== rows) surface.height = rows
    context.clearRect(0, 0, columns, rows)
    context.imageSmoothingEnabled = false

    const lap = time * (2 * Math.PI) / (upper ? 30 : 37) + (upper ? 2.2 : -0.7)
    const heading = Math.cos(lap)
    const visibleWidth = Math.round(width * (0.4 + 0.6 * Math.abs(heading)))
    const travel = Math.min((columns - width) * 0.38, 58)
    const left = Math.round(columns / 2 + Math.sin(lap) * travel - visibleWidth / 2)
    const top = Math.round((rows - height) / 2 + Math.cos(lap) * 3)

    // Sweep the tail through a traveling wave while keeping the head steady.
    for (let column = 0; column < visibleWidth; column++) {
      const progress = column / (visibleWidth - 1)
      const tail = heading >= 0 ? 1 - progress : progress
      const sourceColumn = Math.round((upper ? tail : 1 - tail) * (width - 1))
      const sweep = Math.round(3 * tail * tail * Math.sin(time * 3.4 - tail * 4 + lap))
      context.drawImage(sprite.current, sourceColumn, 0, 1, height, left + column, top + sweep, 1, height)
    }

    surface.dataset.ready = ''
  }, { target: lane, enabled: !reducedMotion })

  return (
    <div ref={lane} className={`absolute inset-x-0 h-24 ${upper ? 'top-0' : 'bottom-0'}`}>
      <canvas
        ref={canvas}
        className="peer absolute inset-0 h-full w-full [image-rendering:pixelated] motion-reduce:hidden"
      />
      <img
        ref={image}
        src={src}
        alt=""
        className={`absolute top-1/2 -translate-y-1/2 motion-safe:peer-data-[ready]:invisible ${upper
          ? 'left-[10%] w-16 sm:left-[13%] sm:w-24'
          : 'right-[10%] w-14 sm:right-[13%] sm:w-[84px]'}`}
        width={width * 3}
        height={height * 3}
      />
    </div>
  )
}

export function QuoteKoi() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none opacity-70">
      <SwimmingKoi src="/koi-kohaku.svg" width={32} height={14} upper />
      <SwimmingKoi src="/koi-sanke.svg" width={28} height={12} upper={false} />
    </div>
  )
}
