import { createFileRoute } from '@tanstack/react-router'
import { getOgImageUrl } from '../../lib/og'

export const Route = createFileRoute('/stories/draft')({
  head: () => {
    const title = 'The weight of the soul'
    const description = 'A prose draft from the Stories folder.'

    return {
      meta: [
        { title: `${title} | Stories` },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'article' },
        { property: 'og:image', content: getOgImageUrl('draft') },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: getOgImageUrl('draft') },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
    }
  },
})
