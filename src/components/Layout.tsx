import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { portfolioData } from '../data/portfolioData'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const { profile } = portfolioData

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={(event) => {
        event.preventDefault()
        main.current?.focus()
      }}>Pular para o conteúdo</a>
      <Navbar name={profile.name} />
      <main id="conteudo" tabIndex={-1} ref={main} className="min-h-[65vh]">
        <Outlet />
      </main>
      <Footer name={profile.name} socials={profile.socials} />
    </>
  )
}
