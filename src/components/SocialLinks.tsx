import { Code2, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import type { portfolioData } from '../data/portfolioData'

const icons = { github: Github, linkedin: Linkedin, email: Mail, instagram: Instagram, coding: Code2 }

export type Socials = typeof portfolioData.profile.socials

export function SocialLinks({ socials, variant = 'inline' }: { socials: Socials; variant?: 'inline' | 'buttons' }) {
  const configured = socials.filter((social) => social.url)
  if (!configured.length) return null

  return (
    <ul aria-label="Canais de contato" className={variant === 'buttons' ? 'social-links justify-center' : 'social-links'}>
      {configured.map(({ kind, label, url }) => {
        const Icon = icons[kind]
        const external = kind !== 'email'

        return (
          <li key={kind}>
            <a
              className={variant === 'buttons' ? 'button button-secondary' : 'text-link'}
              href={url}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
