import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { projectCategories } from '../data/portfolioData'
import type { portfolioData, ProjectCategory } from '../data/portfolioData'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './SectionHeading'
import { Button } from './Button'
import { Card } from './Card'

const filters = ['Todos', ...projectCategories] as const

export function Projects({ projects }: { projects: typeof portfolioData.projects }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos')
  const reducedMotion = useReducedMotion()
  const visibleProjects = filter === 'Todos' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="projetos" className="section-block container-shell" aria-labelledby="projects-title">
      <div className="project-heading">
        <SectionHeading id="projects-title" title="Projetos" description="Trabalhos em desenvolvimento web, UX e engenharia de software." />
        <div className="filters" role="group" aria-label="Filtrar projetos por categoria">
          {filters.map((option) => (
            <Button key={option} aria-pressed={option === filter} onClick={() => setFilter(option)}>{option}</Button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? 'projeto' : 'projetos'}</p>
      {visibleProjects.length === 0 && <p className="muted">Nenhum projeto nesta categoria.</p>}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <Card key={project.id} className="project-card" layout={reducedMotion ? false : 'position'} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
            {project.screenshot ? (
              <img className="block h-auto w-full border-b border-[var(--border)]" src={project.screenshot.src} alt={project.screenshot.alt} width={1265} height={700} loading="lazy" decoding="async" />
            ) : (
              <ProjectVisual visual={project.visual} />
            )}
            <div className="project-body">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className={categoryClass(project.category)}>{project.category}</span>
                {project.context && <span className="project-context">{project.context}</span>}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="Tecnologias e métodos">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {project.details && (
                <details className="project-details">
                  <summary>Ver detalhes <ChevronDown size={15} aria-hidden="true" /></summary>
                  <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </details>
              )}
              {project.links.some((link) => link.url) && (
                <div className="mt-4 flex flex-wrap gap-4">
                  {project.links.filter((link) => link.url).map((link) => (
                    <a className="text-link" key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
                  ))}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

function categoryClass(category: ProjectCategory) {
  return category === 'Python & Engenharia' ? 'category category-cyan' : 'category'
}
