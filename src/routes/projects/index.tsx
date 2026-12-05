import { createFileRoute } from '@tanstack/react-router'
import { getOgImageUrl } from '../../lib/og'

export const Route = createFileRoute('/projects/')({
  head: () => ({
    meta: [
      { title: 'Projects | Abhiram' },
      {
        name: 'description',
        content: 'Selected projects from Abhiram across product engineering, AI systems, and interactive tools.',
      },
      { property: 'og:title', content: 'Projects | Abhiram' },
      {
        property: 'og:description',
        content: 'Selected projects from Abhiram across product engineering, AI systems, and interactive tools.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: getOgImageUrl('projects') },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: getOgImageUrl('projects') },
      { name: 'twitter:title', content: 'Projects | Abhiram' },
      {
        name: 'twitter:description',
        content: 'Selected projects from Abhiram across product engineering, AI systems, and interactive tools.',
      },
    ],
  }),
})
