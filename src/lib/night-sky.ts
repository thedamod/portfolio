import { BAYER_8 } from './dither/matrices'
import { socialImageHeight, socialImageWidth } from './og'

const cellSize = 3
const columns = socialImageWidth / cellSize
const rows = socialImageHeight / cellSize
const paper = '#080b19'

// Avenire's NightSky blue, indigo, and violet ramps, from shadow to cloud rim.
const palette = [
  [paper, '#0c1730', '#132648', '#1c3762', '#295287', '#4ea4ff'],
  [paper, '#131632', '#21234c', '#323666', '#494a96', '#696fea'],
  [paper, '#1a1433', '#291a4b', '#3c235f', '#633587', '#a85bea'],
]

type Lobe = [x: number, y: number, width: number, height: number]

const distantBank: Lobe[] = [
  [12, 191, 34, 17], [45, 190, 28, 23], [69, 197, 27, 13],
  [127, 204, 41, 15], [164, 190, 25, 22], [191, 189, 29, 29],
  [226, 182, 33, 38], [252, 174, 26, 47], [268, 176, 26, 35],
  [296, 195, 38, 29], [323, 199, 34, 14],
  [363, 187, 26, 24], [387, 183, 28, 31], [410, 190, 22, 23],
]

const nearBank: Lobe[] = [
  [4, 202, 25, 14], [31, 209, 30, 12], [85, 205, 32, 10],
  [145, 211, 34, 11], [167, 206, 14, 18], [190, 210, 28, 18],
  [226, 207, 37, 18], [253, 200, 28, 26], [280, 196, 24, 30],
  [304, 204, 28, 24], [340, 213, 29, 17], [391, 211, 45, 15],
]

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const mix = (a: number, b: number, weight: number) => a + (b - a) * weight

function noise(x: number, y: number) {
  const lattice = (ix: number, iy: number) => {
    const hash = Math.imul(ix + 1031, 374761393) ^ Math.imul(iy + 581, 668265263)
    return (Math.imul(hash ^ (hash >>> 13), 1274126177) >>> 0) / 4294967296
  }
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const sx = fx * fx * (3 - 2 * fx)
  const sy = fy * fy * (3 - 2 * fy)

  return mix(
    mix(lattice(ix, iy), lattice(ix + 1, iy), sx),
    mix(lattice(ix, iy + 1), lattice(ix + 1, iy + 1), sx),
    sy,
  )
}

function cloudEdge(bank: Lobe[], x: number, seed: number) {
  let edge = rows + 16
  for (const [cx, cy, width, height] of bank) {
    const distance = (x - cx) / width
    if (Math.abs(distance) < 1) {
      edge = Math.min(edge, cy - height * Math.sqrt(1 - distance * distance))
    }
  }
  return edge + (noise(x / 8, seed) - 0.5) * 7 + (noise(x / 3, seed + 9) - 0.5) * 2
}

function cloudLight(x: number, y: number, edge: number, seed: number) {
  const depth = y - edge
  if (depth < -2) return 0

  const texture = 0.68 * noise(x / 19, y / 12 + seed) + 0.32 * noise(x / 6, y / 5 + seed)
  const rim = Math.exp(-Math.max(0, depth) / 19)
  return clamp((depth + 2) / 6) * (1.9 + 1.55 * rim + 2.6 * (texture - 0.5))
}

function paintSky() {
  const paths = new Map<string, string>()
  const backEdges = Array.from({ length: columns }, (_, x) => cloudEdge(distantBank, x, 1))
  const frontEdges = Array.from({ length: columns }, (_, x) => cloudEdge(nearBank, x, 7))
  const { size, steps, thresholds } = BAYER_8
  const maxTone = palette[0].length - 1

  function colorAt(x: number, y: number) {
    const horizon = Math.pow(y / rows, 4)
    const atmosphere = horizon * (0.68 + 0.55 * noise(x / 100, 5))
    const distant = cloudLight(x, y, backEdges[x], 14)
    const near = cloudLight(x, y, frontEdges[x], 31)
    const foreground = clamp((y - frontEdges[x] + 1) / 5)
    const tone = Math.min(maxTone, mix(Math.max(atmosphere, distant), near * 0.88, foreground))
    const row = ((rows - y - 1) % size) * size
    const threshold = thresholds[row + x % size]

    // Match DitherShader's tone quantization and palette lookup at 3px per cell.
    const scaled = Math.round((tone / maxTone) * steps) / steps * maxTone
    const lower = Math.floor(scaled)
    const shade = lower + Number(scaled - lower >= threshold)
    const hue = 2 * x / (columns - 1)
    const hueLower = Math.floor(hue)
    const hueThreshold = thresholds[row + (x + size / 2) % size]
    const ramp = hueLower + Number(hue - hueLower >= hueThreshold)

    return palette[ramp][shade]
  }

  for (let y = 0; y < rows; y += 1) {
    let color = colorAt(0, y)
    let from = 0
    for (let x = 1; x <= columns; x += 1) {
      const nextColor = x === columns ? paper : colorAt(x, y)
      if (nextColor === color) continue

      if (color !== paper) {
        const length = x - from
        const run = `M${from} ${y}h${length}v1h-${length}z`
        paths.set(color, (paths.get(color) ?? '') + run)
      }
      from = x
      color = nextColor
    }
  }
  return [...paths].map(([color, path]) => `<path fill="${color}" d="${path}"/>`).join('')
}

const stars = Array.from({ length: 45 }, (_, index) => {
  const x = (index * 97 + 13) % columns
  const y = 7 + ((index * 53) % 117)
  const opacity = x < 285 ? 0.24 : 0.58
  return `<rect x="${x}" y="${y}" width="0.65" height="0.65" opacity="${opacity}"/>`
}).join('')

const sparkles = [[290, 42], [348, 60], [331, 87], [378, 105]]
  .map(([x, y]) => `<path d="M${x} ${y - 1}h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/>`)
  .join('')

export const nightSkySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${socialImageWidth}" height="${socialImageHeight}" viewBox="0 0 ${columns} ${rows}" shape-rendering="crispEdges">
  <rect width="${columns}" height="${rows}" fill="${paper}"/>
  ${paintSky()}
  <g fill="#c8d7ff">${stars}${sparkles}</g>
</svg>`
