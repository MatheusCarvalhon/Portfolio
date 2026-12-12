import { ArrowUp, Braces } from 'lucide-react'
import { SocialLinks, type Socials } from './SocialLinks'

export function Footer({ name, socials }: { name: string; socials: Socials }) {
  return (
    <footer className="site-footer">
      <div className="container-shell flex flex-wrap items-center justify-between gap-4">
        <span className="flex items-center gap-2"><Braces size={18} aria-hidden="true" /> © {new Date().getFullYear()} {name}</span>
        <SocialLinks socials={socials} />
        <button className="text-link" type="button" onClick={() => window.scrollTo({ top: 0 })}>Voltar ao topo <ArrowUp size={15} aria-hidden="true" /></button>
      </div>
    </footer>
  )
}
