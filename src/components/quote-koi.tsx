import { useRef } from 'react'
import { useFrameLoop, usePrefersReducedMotion } from '../lib/dither/motion'

const spriteWidth = 76
const spriteHeight = 22
const palette = ['--color-app-text', '--dither-ink', '--dither-mist', '--color-app-bg'] as const

// Each layer uses hard-edged shapes on the same pixel grid, with the head at x = 0.
const fish = [
  {
    paths: [
      'M6 6H19V7H27V8H35V9H45V10H54V12H44V13H34V14H25V15H17V16H6V15H3V14H1V13H0V9H1V8H3V7H6Z',
      'M5 6H12V7H16V9H13V11H9V13H5V12H3V9H5ZM19 8H24V9H29V11H25V13H20V12H17V10H19ZM32 9H38V10H44V12H35V13H31V11H32Z',
      'M14 7V4H17V2H22V3H24V5H21V7ZM15 15H24V17H22V19H16V18H13V17H15ZM42 10H49V9H55V7H60V5H66V3H73V4H76V5H69V7H65V9H60V11H55V12H60V14H65V16H70V18H74V20H68V19H63V17H59V15H54V14H48V13H42Z',
      'M3 9H5V10H3ZM3 12H5V13H3Z',
    ],
    phase: 0.37,
    period: 28,
  },
  {
    paths: [
      'M5 7H17V8H25V9H32V10H49V12H39V13H30V14H21V15H7V14H3V13H1V12H0V10H1V9H3V8H5Z',
      'M8 7H14V8H17V10H14V12H10V14H6V12H5V9H8ZM21 9H27V10H32V12H28V13H23V12H20V10H21ZM37 10H44V12H37Z',
      'M13 8V5H16V3H21V4H23V6H20V8ZM13 15H21V16H24V18H19V20H15V18H12V16H13ZM44 10H51V8H56V6H60V4H65V2H71V3H74V4H68V6H64V8H60V10H55V12H60V13H66V14H70V16H76V18H70V17H64V16H59V15H54V13H44Z',
      'M3 9H5V10H3ZM3 12H5V13H3Z',
    ],
    phase: 3.65,
    period: 37,
  },
]

function rasterize(paths: string[]) {
  const sprite = document.createElement('canvas')
  sprite.width = spriteWidth
  sprite.height = spriteHeight
  const context = sprite.getContext('2d')!

  return paths.map(path => {
    context.clearRect(0, 0, spriteWidth, spriteHeight)
    context.fill(new Path2D(path))
    const { data } = context.getImageData(0, 0, spriteWidth, spriteHeight)
    return Array.from({ length: spriteWidth }, (_, x) =>
      Array.from({ length: spriteHeight }, (_, y) => y)
        .filter(y => data[(y * spriteWidth + x) * 4 + 3] >= 128),
    )
  })
}

function swim(
  context: CanvasRenderingContext2D,
  sprite: ReturnType<typeof rasterize>,
  style: CSSStyleDeclaration,
  width: number,
  height: number,
  time: number,
  { phase, period }: (typeof fish)[number],
  index: number,
) {
  const radiusX = width * (index === 0 ? 0.35 : 0.28)
  const radiusY = height * (index === 0 ? 0.31 : 0.36)
  const direction = index === 0 ? 1 : -1
  const length = Math.min(width * 0.57, spriteWidth)
  let angle = phase + direction * time * 2 * Math.PI / period

  // Step backward along the orbit at even distances so the tail follows the head through turns.
  const spine = Array.from({ length: spriteWidth }, (_, column) => {
    const dx = -radiusX * Math.sin(angle)
    const dy = radiusY * Math.cos(angle)
    const speed = Math.hypot(dx, dy)
    const normalX = -dy / speed * direction
    const normalY = dx / speed * direction
    const tail = column / (spriteWidth - 1)
    const wave = 4.5 * tail ** 1.7 * Math.sin(time * 3 - tail * 7 + phase)
    const x = width / 2 + radiusX * Math.cos(angle) + normalX * wave
    const y = height / 2 + radiusY * Math.sin(angle) + normalY * wave
    angle -= direction * (length / spriteWidth) / speed
    return { x, y, normalX, normalY }
  })

  sprite.forEach((columns, layer) => {
    context.fillStyle = style.getPropertyValue(palette[(layer === 1 || layer === 2) && index === 1 ? 3 - layer : layer]).trim()
    columns.forEach((rows, column) => {
      const { x, y, normalX, normalY } = spine[column]
      for (const row of rows) {
        const offset = (row + 0.5 - spriteHeight / 2) * length / spriteWidth
        const pixelX = x + normalX * offset
        const pixelY = y + normalY * offset
        // Sample both sides of the pixel to keep the curved silhouette connected.
        const left = Math.round(pixelX - 0.24)
        const top = Math.round(pixelY - 0.24)
        context.fillRect(left, top, Math.round(pixelX + 0.24) - left + 1, Math.round(pixelY + 0.24) - top + 1)
      }
    })
  })
}

export function QuoteKoi() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const sprites = useRef<ReturnType<typeof rasterize>[] | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  useFrameLoop(time => {
    const surface = canvas.current
    if (!surface || reducedMotion) return
    const context = surface.getContext('2d')
    if (!context) return

    const pixelSize = window.innerWidth >= 640 ? 3 : 2
    const width = Math.round(surface.clientWidth / pixelSize)
    const height = Math.round(surface.clientHeight / pixelSize)
    if (!width || !height) return
    if (surface.width !== width) surface.width = width
    if (surface.height !== height) surface.height = height

    sprites.current ??= fish.map(({ paths }) => rasterize(paths))
    context.clearRect(0, 0, width, height)
    const style = getComputedStyle(surface)
    sprites.current.forEach((sprite, index) => swim(context, sprite, style, width, height, time, fish[index], index))
    surface.dataset.ready = ''
  }, { target: canvas, enabled: !reducedMotion, fps: 24 })

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
      <canvas ref={canvas} className="peer absolute inset-0 h-full w-full [image-rendering:pixelated] motion-reduce:hidden" />
      {fish.map(({ paths, phase }, index) => (
        <svg
          key={phase}
          viewBox={`0 0 ${spriteWidth} ${spriteHeight}`}
          shapeRendering="crispEdges"
          className={`absolute w-[43%] max-w-56 motion-safe:peer-data-[ready]:invisible ${index === 0 ? 'top-7 left-[8%]' : 'right-[8%] bottom-7 -scale-x-100'}`}
        >
          {paths.map((path, layer) => (
            <path key={path} d={path} fill={`var(${palette[(layer === 1 || layer === 2) && index === 1 ? 3 - layer : layer]})`} />
          ))}
        </svg>
      ))}
    </div>
  )
}
