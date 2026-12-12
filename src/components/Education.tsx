import { BookOpen, GraduationCap } from 'lucide-react'
import type { portfolioData } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Education({ education }: { education: typeof portfolioData.education }) {
  return (
    <section id="formacao" className="section-block section-band" aria-labelledby="education-title">
      <div className="container-shell">
        <SectionHeading id="education-title" title="Formação e certificações" />
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {education.map(({ title, institution, status, description }) => (
            <li className="surface education-card" key={title}>
              <span className="tile-icon">{institution ? <GraduationCap size={21} aria-hidden="true" /> : <BookOpen size={19} aria-hidden="true" />}</span>
              <div>
                {status && <span className="category">{status}</span>}
                <h3>{title}</h3>
                {institution && <p className="muted">{institution}</p>}
                {description && <p className="muted">{description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
