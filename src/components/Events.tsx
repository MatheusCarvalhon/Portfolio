import { MapPin, Zap } from 'lucide-react'
import type { portfolioData } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Events({ events }: { events: typeof portfolioData.events }) {
  return (
    <section id="eventos" className="section-block container-shell" aria-labelledby="events-title">
      <SectionHeading id="events-title" title="Eventos e participações" />
      <ul className="grid gap-4">
        {events.map(({ title, year, location, description }) => (
          <li className="surface event-card" key={`${title}-${year}`}>
            <span className="tile-icon"><Zap size={23} aria-hidden="true" /></span>
            <div>
              <h3>{title}</h3>
              <p className="event-location"><MapPin size={15} aria-hidden="true" /> {location}</p>
              <p className="muted">{description}</p>
            </div>
            <time className="event-year" dateTime={year}>{year}</time>
          </li>
        ))}
      </ul>
    </section>
  )
}
