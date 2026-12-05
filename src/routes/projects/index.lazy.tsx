import { createLazyFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { ProjectGrid } from '../../components/project-grid'
import { projects } from '../../content/portfolio'

export const Route = createLazyFileRoute('/projects/')({
  component: ProjectsList,
})

function ProjectsList() {
  return (
    <main className="pb-12 pt-4 text-sm leading-relaxed sm:pt-8">
      <section>
        <div aria-hidden="true" className="home-dither-rule" />
        <div className="flex items-center gap-2 py-6">
          <Link to="/" className="project-back-link" aria-label="Back to homepage">
            <ArrowLeft size={16} aria-hidden="true" />
          </Link>
          <h1 className="text-xl font-bold">Projects</h1>
        </div>
        <div aria-hidden="true" className="home-dither-rule" />
        <div className="pt-6">
          <ProjectGrid projects={projects} heading="h2" />
        </div>
      </section>
    </main>
  )
}
