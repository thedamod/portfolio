import { blogMetadata } from '../content/blog-metadata'
import { profile } from '../content/portfolio'

export type OgCard = {
  title: string
  label: string
  subtitle?: string
}

export const siteOgCards = {
  portfolio: {
    title: profile.name,
    label: profile.role,
    subtitle: 'Building Avenire',
  },
  projects: {
    title: 'Projects',
    label: profile.name,
  },
  writing: {
    title: 'Writing',
    label: profile.name,
  },
  draft: {
    title: 'The weight of the soul',
    label: 'Stories',
  },
} satisfies Record<string, OgCard>

export const blogOgCards = blogMetadata.map(({ slug, title, shareTitle }) => ({
  slug: `blog-${slug}`,
  originalTitle: title,
  card: { title: shareTitle ?? title, label: 'Writing' },
}))
