import type { APIRoute } from 'astro'
import { nightSkySvg } from '../../lib/night-sky'

export const GET: APIRoute = () => new Response(nightSkySvg, {
  headers: { 'Content-Type': 'image/svg+xml' },
})
