import { useRef, useState } from 'react'
import { ArrowUpRight, Github, Maximize2, Play, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import type { Project } from '../content/portfolio'
import { ProjectGallery } from './project-gallery'

export function ProjectGrid({ projects, heading = 'h3' }: { projects: Project[]; heading?: 'h2' | 'h3' }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} heading={heading} />
      ))}
    </div>
  )
}

function ProjectCard({ project, heading: Heading }: { project: Project; heading: 'h2' | 'h3' }) {
  const previews = project.screenshots?.slice(0, project.previewCount ?? 1)

  return (
    <article className="project-card">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button type="button" className="project-card-preview" aria-label={`View ${project.title} project details`}>
            <img src="/social/night-sky.svg" alt="" className="project-card-sky" loading="lazy" decoding="async" />
            <span className="project-card-screens">
              {previews?.length ? previews.map((screenshot) => (
                <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
              )) : (
                <img className="project-card-icon" src={project.icon} alt="" loading="lazy" decoding="async" />
              )}
            </span>
            <span className="project-card-expand" aria-hidden="true">
              {project.playUrl ? <Play size={14} /> : <Maximize2 size={14} />}
            </span>
          </button>
        </Dialog.Trigger>
        <ProjectDetails project={project} />
      </Dialog.Root>

      <div className="project-card-title">
        <Heading>{project.title}</Heading>
        <ProjectLinks project={project} />
      </div>
      <p className="project-card-summary">{project.summary}</p>
      <ProjectTags tags={project.tags} />
    </article>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.sourceUrl) return null

  return (
    <div className="project-card-links">
      {project.liveUrl ? (
        <a href={project.liveUrl} aria-label={`Open ${project.title} live site`}>
          Live <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      ) : null}
      {project.sourceUrl ? (
        <a href={project.sourceUrl} aria-label={`View ${project.title} source code`}>
          <Github size={12} aria-hidden="true" /> Code
        </a>
      ) : null}
    </div>
  )
}

function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <ul className="project-card-tags" aria-label="Project tags">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  )
}

function ProjectDetails({ project }: { project: Project }) {
  const [playing, setPlaying] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)

  function stopPlaying() {
    if (dialog.current && document.fullscreenElement === dialog.current) {
      void document.exitFullscreen().catch(() => {})
    }
    dialog.current?.focus({ preventScroll: true })
    setPlaying(false)
  }

  function startPlaying() {
    dialog.current?.focus({ preventScroll: true })
    setPlaying(true)
    void dialog.current?.requestFullscreen?.().catch(() => {})
  }

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="project-dialog-overlay" />
      <Dialog.Content
        ref={dialog}
        className={playing ? 'project-dialog project-dialog-playing' : 'project-dialog'}
        onCloseAutoFocus={() => setPlaying(false)}
        onEscapeKeyDown={(event) => {
          if (playing) {
            event.preventDefault()
            stopPlaying()
          }
        }}
      >
        <div className={playing ? 'sr-only' : 'flex items-start justify-between gap-4'}>
          <div className="min-w-0">
            <Dialog.Title className="text-2xl font-bold tracking-tight">{project.title}</Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-6 text-app-text-muted">
              {project.summary}
            </Dialog.Description>
          </div>
          {playing ? null : (
            <Dialog.Close className="project-dialog-close" aria-label="Close project details">
              <X size={18} aria-hidden="true" />
            </Dialog.Close>
          )}
        </div>

        {playing && project.playUrl ? (
          <>
            <button
              type="button"
              className="project-game-exit"
              aria-label={`Exit ${project.title}`}
              title="Exit game"
              onClick={stopPlaying}
            >
              <X size={18} aria-hidden="true" />
            </button>
            <iframe
              src={project.playUrl}
              title={`Play ${project.title}`}
              className="project-game-frame"
              allow="autoplay; gamepad"
              onLoad={(event) => {
                if (document.activeElement === dialog.current) event.currentTarget.focus({ preventScroll: true })
              }}
            />
          </>
        ) : (
          <>
            {project.playUrl ? (
              <div className="project-game-launch">
                <button type="button" className="project-play-button" onClick={startPlaying}>Play fullscreen</button>
                <p className="text-app-text-muted">Use a keyboard or controller.</p>
              </div>
            ) : null}

            {project.screenshots?.length ? (
              <ProjectGallery screenshots={project.screenshots} projectTitle={project.title} />
            ) : null}

            <ProjectLinks project={project} />

            <ol className="list-decimal space-y-2 border-t border-app-border pt-5 pl-5 text-sm leading-6 text-app-text-muted">
              {project.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ol>
            <ProjectTags tags={project.tags} />
          </>
        )}
      </Dialog.Content>
    </Dialog.Portal>
  )
}
