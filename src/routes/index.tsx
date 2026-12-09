import { createFileRoute, Link } from '@tanstack/react-router'
import { Calendar, ArrowRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { GitHubHeatmap } from '../components/github-heatmap'
import { DitherSky } from '../components/dither-sky'
import { SiteMasthead } from '../components/site-masthead'
import { ProjectGrid } from '../components/project-grid'
import { getRecentBlogs } from '../content/blog-metadata'
import { patentWork, profile, homepageProjects, siteDescription, skillGroups, socialLinks } from '../content/portfolio'
import { getOgImageUrl } from '../lib/og'
import { usePrefersReducedMotion } from '../lib/dither/motion'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Abhiram | Student | Founder' },
      {
        name: 'description',
        content: siteDescription,
      },
      { property: 'og:title', content: 'Abhiram | Student | Founder' },
      {
        property: 'og:description',
        content: siteDescription,
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: getOgImageUrl('portfolio') },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Abhiram | Student | Founder' },
      {
        name: 'twitter:description',
        content: siteDescription,
      },
      { name: 'twitter:image', content: getOgImageUrl('portfolio') },
    ],
  }),
  component: Index,
})

function DitherRule() {
  return <div aria-hidden="true" className="home-dither-rule" />
}

function MarginNote({ children }: { children: string }) {
  return <p className="home-margin-note">{children}<span aria-hidden="true" /></p>
}

function IntroIcon({ label, children }: { label: string; children: ReactNode }) {
  const [playing, setPlaying] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  function play() {
    if (!reducedMotion) setPlaying(true)
  }

  return (
    <button
      type="button"
      className="home-intro-action"
      aria-label={label}
      data-playing={playing ? '' : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') play()
      }}
      onClick={play}
      onAnimationEnd={(event) => {
        if (event.target instanceof Element && event.target.hasAttribute('data-intro-motion')) setPlaying(false)
      }}
    >
      {children}
    </button>
  )
}

function WaveHello() {
  return (
    <IntroIcon label="Wave hello">
    <svg className="home-intro-wave" data-intro-motion viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M22.6 27.9c-4.1 2.8-8.5 2.3-11.9-1L5.6 22a1.9 1.9 0 0 1 2.5-2.8l3 2.2-6.2-8.6a1.7 1.7 0 0 1 2.7-2l5.3 6.1-4.7-8.8a1.7 1.7 0 0 1 3-1.6l4.4 7.5-2.9-8.2a1.7 1.7 0 0 1 3.2-1.2l3.3 7.8-.6-6a1.6 1.6 0 0 1 3.2-.4l1 7.6c.2 1.1.6 2.1 1.1 3.1l.9 1.8c1.7 3.3.8 7.2-2.2 9.4Z"
        fill="#ffc35f"
        stroke="#9f582b"
        strokeWidth=".8"
        strokeLinejoin="round"
      />
      <path d="M11.1 21.4c2.1-1.9 5.2-1.8 7 .5" fill="none" stroke="#b26732" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M25 6.5c1.5 1.5 2.4 3.4 2.5 5.5m.8-6.3c1.4 1.6 2.2 3.5 2.4 5.6M2 22.5c1 2 2.5 3.5 4.4 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
    </IntroIcon>
  )
}

function Index() {
  const blogCardClass = 'group flex flex-col gap-2 p-4 -mx-4 dither-card'
  const blogTagClass = 'pill px-2 py-0.5 text-[10px]'
  const recentBlogs = getRecentBlogs(3)

  return (
    <main className="flex flex-col text-sm leading-relaxed">
      <div className="home-hero">
        <DitherSky />
        <SiteMasthead home />
        <div className="home-identity">
          <img
            src={profile.image}
            alt=""
            width="48"
            height="48"
            decoding="async"
            className="h-12 w-12 rounded-md border border-app-border object-cover"
          />
          <div>
            <h1>{profile.name}</h1>
            <p>{profile.role}</p>
          </div>
        </div>
      </div>

      <section className="home-intro-shell">
        <div className="flex max-w-[38rem] flex-col gap-6 text-[0.95rem] leading-7 text-app-text-muted">
          <div>
            <p>
              Hi, I'm <span className="whitespace-nowrap">Abhiram <WaveHello />.</span> I like <em className="text-app-heading">physics</em>, and I like
              building things even more, mostly where{' '}
              <em className="text-app-heading">machine learning</em> meets{' '}
              <em className="text-app-heading">engineering</em>.
            </p>
          </div>
          <p>
            I study <span className="home-intro-topic">
              <em className="text-app-heading">MSc Economics</em>{' '}
              <IntroIcon label="Make the economics chart rise">
                <svg className="text-site-highlight" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 19v-3l4-4 4 2v5Z" fill="currentColor" opacity=".24" />
                  <path d="M4 5v14h16M5 16l4-4 4 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path className="home-intro-chart-rise" data-intro-motion d="m13 14 7-5m-4 0h4v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </IntroIcon>
            </span> at{' '}
            <em className="text-app-heading">BITS Pilani Hyderabad</em> and work as a full-stack
            engineer.
          </p>
          <p>
            Most of my building time goes into{' '}
            <span className="home-intro-topic">
              <a href="https://avenire.space" className="site-text-link">Avenire</a>{' '}
              <IntroIcon label="Animate the Avenire mark">
                <img className="home-intro-avenire" data-intro-motion src="/projects/icons/avenire.svg" alt="" width="32" height="32" />
              </IntroIcon>
            </span>. Studying shouldn't feel like managing a project. I'm building a place
            for your notes, papers, and tabs that makes them easy to find again and gets your next
            study session ready before you ask.
          </p>
          <p>
            Off the clock, it's the <span className="home-intro-topic">
              <em className="text-app-heading">guitar</em>{' '}
              <IntroIcon label="Strum the guitar">
                <svg className="home-intro-guitar" data-intro-motion viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m11.7 12.3 6.1-8.1 2 1.6-6.3 8" stroke="#f2cb91" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M5.1 13.8c1.1-.8 2.1-.2 3-.8.7-.5.4-1.7 1.2-2.4 1.1-1 3.2-.3 4.5.9 1.5 1.3 2.2 3.2 1.4 4.5-.6.9-1.7.5-2.4 1.1-.7.7-.2 2-1.3 3-1.6 1.6-4.6 1.1-6.4-.6-1.8-1.7-1.7-4.3 0-5.7Z" fill="#ffc35f" stroke="#9f582b" strokeWidth=".85" />
                  <path d="m17.5 4.9 1.8-2.2 2.2 1.7-1.8 2.2zM7.1 16.8l2 1.7" fill="#f2cb91" stroke="#9f582b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="11.1" cy="14.8" r="1.55" fill="#59351f" />
                </svg>
                <svg className="home-intro-note home-intro-note-first" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M5 8.5V2l5-1v2.4l-5 1" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                  <ellipse cx="3.7" cy="8.8" rx="2.3" ry="1.6" fill="currentColor" />
                </svg>
                <svg className="home-intro-note home-intro-note-second" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M5 8.5V2c.7 1.3 1.6 2 3.5 2.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  <ellipse cx="3.7" cy="8.8" rx="2.3" ry="1.6" fill="currentColor" />
                </svg>
              </IntroIcon>
            </span>, sketching, good
            conversations with friends, and admiring how Koenigseggs look.
          </p>
          <p>
            <a href={socialLinks[0]?.href} className="site-text-link">{socialLinks[0]?.value}</a>{' '}
            ·{' '}
            <a href={socialLinks[1]?.href} className="site-text-link">{socialLinks[1]?.value}</a>{' '}
            ·{' '}
            <a href={socialLinks[2]?.href} className="site-text-link">{socialLinks[2]?.value}</a>
          </p>
        </div>
      </section>

      <section id="crafts" className="mt-8">
        <DitherRule />
        <h2 className="py-6 text-xl font-bold">Projects</h2>
        <DitherRule />
        <div className="pt-6">
          <ProjectGrid projects={homepageProjects} />
        </div>
        <div className="mt-6 flex justify-center">
          <Link to="/projects" className="site-text-link items-center gap-2">
            See all projects <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="flex flex-col pt-12">
        <DitherRule />
        <h2 className="text-xl font-bold py-6">GitHub Activity</h2>
        <DitherRule />
        <div className="home-annotated pt-6">
          <GitHubHeatmap username="thedamod" />
          <MarginNote>Each square is a day</MarginNote>
        </div>
      </section>

      <section className="flex flex-col pt-12">
        <DitherRule />
        <div className="flex flex-col gap-5 py-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-app-text-subtle">{patentWork.meta}</span>
            <h2 className="mt-2 text-xl font-bold text-app-heading">{patentWork.title}</h2>
          </div>
        </div>
        <DitherRule />
        <div className="flex max-w-[38rem] flex-col gap-4 pt-6 text-sm leading-7 text-app-text-muted">
          <p>{patentWork.body}</p>
          <a
            href={patentWork.href}
            className="inline-flex w-fit text-xs font-semibold uppercase tracking-[0.18em] text-app-heading transition-colors hover:text-app-text"
          >
            View patent record ↗
          </a>
        </div>
      </section>

      <section className="flex flex-col pt-12">
        <DitherRule />
        <h2 className="text-xl font-bold py-6">Skills & Technology</h2>
        <DitherRule />
        <div className="flex flex-col gap-4 pt-6">
          {Object.entries(skillGroups).map(([group, skills]) => (
            <SkillRow key={group} label={group} skills={skills} />
          ))}
        </div>
      </section>

      <section className="flex flex-col pt-12">
        <DitherRule />
        <div className="flex items-center justify-between py-6">
          <h2 className="text-xl font-bold">Blogs</h2>
          <Link
            to="/blog"
            className="p-2 -mr-2 rounded-sm hover:bg-app-surface-2 transition-colors interact-hover"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <DitherRule />
        <div className="flex flex-col gap-4 pt-6">
          {recentBlogs.map((blog) => (
            <div key={blog.slug}>
              <Link to="/blog/$slug" params={{ slug: blog.slug }} className={blogCardClass}>
                <h3 className="text-base font-semibold group-hover:underline line-clamp-2">{blog.title || blog.slug}</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-app-text-subtle">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {blog.date || 'Recent'}
                  </span>
                  <div className="flex items-center gap-2 overflow-hidden min-w-0">
                    {(blog.tags || []).map((tag: string) => (
                      <span key={tag} className={blogTagClass}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative flex flex-col items-center gap-6 py-24 text-center text-app-text-muted">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
          <img
            src="/koi-kohaku.svg"
            alt=""
            width="72"
            height="42"
            className="absolute top-7 left-[10%] w-12 opacity-70 sm:left-[13%] sm:w-[72px]"
          />
          <img
            src="/koi-sanke.svg"
            alt=""
            width="60"
            height="36"
            className="absolute right-[10%] bottom-7 w-10 opacity-65 sm:right-[13%] sm:w-[60px]"
          />
        </div>
        <span className="quote-mark text-4xl text-app-text-subtle" aria-hidden="true">“</span>
        <blockquote className="max-w-md text-lg italic leading-relaxed">
          Doubt is a fog of your own making; the path becomes clear the moment you take the first step.
        </blockquote>
        <p className="text-sm">Abhiram Damodara</p>
      </footer>

      <DitherRule />
    </main>
  )
}

function SkillRow({ label, skills }: { label: string; skills: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-[10px] uppercase tracking-[0.28em] text-app-text-subtle">{label}</h3>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-app-text-muted">
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  )
}
