import { Mail } from 'lucide-react'
import { SocialLinks, type Socials } from './SocialLinks'

export function Contact({ socials }: { socials: Socials }) {
  return (
    <section id="contato" className="section-block container-shell" aria-labelledby="contact-title">
      <div className="contact-panel">
        <span className="tile-icon"><Mail size={24} aria-hidden="true" /></span>
        <h2 id="contact-title">Contato</h2>
        {socials.some((social) => social.url) ? (
          <SocialLinks socials={socials} variant="buttons" />
        ) : (
          <p className="muted">Os canais de contato ainda não foram informados.</p>
        )}
      </div>
    </section>
  )
}
