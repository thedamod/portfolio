export type BlogMetadata = {
  slug: string
  title: string
  shareTitle?: string
  date: string
  tags: string[]
  description?: string
  readTime?: number
}

export const blogMetadata: BlogMetadata[] = [
  {
    slug: 'misconception-engine',
    title: "How Avenire Knows When You're Wrong Before You Do",
    shareTitle: 'How Avenire Detects Misconceptions',
    date: '2026-07-04',
    tags: ['engineering', 'ai', 'learning-science'],
    description: "A deep dive into the misconception detection engine powering Apollo — from passive session inference to real-time signal interception.",
  },
  {
    slug: 'algorithm-that-never-forgets',
    title: 'The Algorithm That Never Forgets',
    date: '2026-07-01',
    tags: ['engineering', 'memory', 'spaced-repetition', 'learning-science'],
    description:
      "A deep dive into the spaced repetition engine powering Avenire's memory infrastructure — from the mathematics of forgetting to a living, closed-loop study system.",
  },
  {
    slug: 'retrieval-infrastructure',
    title: 'How Apollo Searches Your Mind',
    date: '2026-06-28',
    tags: ['engineering', 'avenire', 'retrieval', 'postgres'],
  },
  {
    slug: 'ai-visualization-layer',
    title: 'Building an AI Visualization Layer from Scratch (and What I Stole from Claude)',
    shareTitle: 'Building Avenire’s AI Visualization Layer',
    date: '2026-06-25',
    tags: ['Avenire', 'AI', 'Visualization', 'Engineering', 'Design'],
  },
  {
    slug: 'search-retrieval-system',
    title: "How I Built Avenire's Search Retrieval System (Multimodal Embeddings, PDF Pipelines, Video Ingestion)",
    shareTitle: 'How I Built Avenire’s Search',
    date: '2026-06-22',
    tags: ['Avenire', 'RAG', 'AI', 'Engineering', 'Search'],
  },
  {
    slug: 'learning-itself',
    title: 'What Building Avenire Taught Me About Learning Itself',
    shareTitle: 'What Avenire Taught Me About Learning',
    date: '2026-06-19',
    tags: ['Avenire', 'Learning', 'AI', 'Education'],
  },
  {
    slug: 'naming-avenire',
    title: "Why I Named My Startup Avenire — A Word That Doesn't Exist in English",
    shareTitle: 'Why I Named My Startup Avenire',
    date: '2026-06-16',
    tags: ['Avenire', 'Startups', 'Naming', 'Philosophy'],
  },
]

function parseBlogDate(date: string) {
  const timestamp = Date.parse(date)
  return Number.isNaN(timestamp) ? 0 : timestamp
}

export function getSortedBlogs() {
  return [...blogMetadata].sort((a, b) => parseBlogDate(b.date) - parseBlogDate(a.date))
}

export function getRecentBlogs(limit = 3) {
  return getSortedBlogs().slice(0, limit)
}

export function getBlogBySlug(slug: string) {
  return blogMetadata.find((blog) => blog.slug === slug)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
