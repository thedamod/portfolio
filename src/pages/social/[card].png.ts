import type { APIRoute } from 'astro'
import { blogOgCards, siteOgCards, type OgCard } from '../../lib/og-cards'
import { renderOgImage } from '../../lib/render-og-image'

export function getStaticPaths() {
  return [
    ...Object.entries(siteOgCards).map(([slug, card]) => ({ params: { card: slug }, props: { card } })),
    ...blogOgCards.map(({ slug, card }) => ({ params: { card: slug }, props: { card } })),
  ]
}

export const GET: APIRoute<{ card: OgCard }> = ({ props }) => renderOgImage(props.card)
