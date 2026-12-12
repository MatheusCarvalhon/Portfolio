import { ArrowDown, ArrowUpRight, Code2, MapPin, Terminal, Workflow } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { portfolioData } from '../data/portfolioData'
import { SocialLinks } from './SocialLinks'
import { Link } from 'react-router'

const portraits = import.meta.glob<string>('../assets/profile.png', {
  eager: true,
  query: '?url',
  import: 'default',
})
const portraitUrl = portraits['../assets/profile.png']

export function Hero({ profile }: { profile: typeof portfolioData.profile }) {
  const reducedMotion = useReducedMotion()
  const [degree, role] = profile.headline.split(' | ', 2)

  return (
    <section id="sobre" className="hero" aria-labelledby="hero-title">
      <div className="container-shell hero-layout">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <p className="location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
          <h1 id="hero-title"><span className="hero-greeting">Olá, eu sou</span>{profile.name}<span className="hero-period">.</span></h1>
          <p className="hero-role">{degree}{role && <><span className="sr-only"> | </span><br />{role}</>}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/projetos" className="button button-primary">Ver projetos <ArrowDown size={17} aria-hidden="true" /></Link>
            <Link to="/contato" className="button button-secondary">Contato <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="mt-5"><SocialLinks socials={profile.socials} /></div>
        </motion.div>
        {portraitUrl ? (
          <img
            src={portraitUrl}
            alt={`Foto de perfil de ${profile.name}`}
            className="hero-portrait `aspect-[4/5]` rounded-2xl border-2 border-cyan-500/40 object-cover object-top shadow-lg shadow-cyan-500/20 transition-transform duration-300 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100"
          />
        ) : <HeroIllustration />}
      </div>
    </section>
  )
}

function HeroIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="orbit orbit-outer" /><div className="orbit orbit-inner" />
      <span className="orbit-point orbit-point-top" /><span className="orbit-point orbit-point-bottom" />
      <div className="hero-terminal">
        <div className="terminal-bar"><span className="traffic-lights"><i /><i /><i /></span><span><Terminal size={13} /> portfolio.ts</span></div>
        <div className="terminal-code">
          <span><i>01</i><b>const</b> portfolio = {'{'}</span>
          <span><i>02</i>&nbsp; frontEnd: <em>'React + TypeScript'</em>,</span>
          <span><i>03</i>&nbsp; backEnd: <em>'Python'</em>,</span>
          <span><i>04</i>&nbsp; design: <em>'Figma'</em>,</span>
          <span><i>05</i>{'}'}</span>
        </div>
      </div>
      <span className="art-chip art-chip-code"><Code2 size={22} /></span>
      <span className="art-chip art-chip-flow"><Workflow size={21} /></span>
    </div>
  )
}
