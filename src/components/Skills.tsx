import { Boxes, Layers3, Terminal } from 'lucide-react'
import type { portfolioData } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const icons = { frontend: Layers3, backend: Terminal, methods: Boxes }

export function Skills({ skills }: { skills: typeof portfolioData.skills }) {
  return (
    <section id="habilidades" className="section-block section-band" aria-labelledby="skills-title">
      <div className="container-shell">
        <SectionHeading id="skills-title" title="Habilidades técnicas" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {skills.map(({ kind, title, items }) => {
            const Icon = icons[kind]
            return (
              <article className="surface skill-card" key={kind}>
                <span className="tile-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <ul className="tag-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
