import { blogOgCards, siteOgCards } from '../src/lib/og-cards'
import { renderOgImage } from '../src/lib/render-og-image'

export const config = {
  runtime: 'edge',
}

export default function handler(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title')?.trim() || 'Blog Post'

  if (title === 'Abhiram | Student | Founder') {
    return renderOgImage(siteOgCards.portfolio)
  }

  if (title === 'Blog | Abhiram') {
    return renderOgImage(siteOgCards.writing)
  }

  const blog = blogOgCards.find(({ originalTitle }) => originalTitle === title)
  return renderOgImage(blog?.card ?? { title: title.slice(0, 100), label: 'Writing' })
}
