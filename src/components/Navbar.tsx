import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Braces, Menu, Moon, Sun, X } from 'lucide-react'
import { navigation } from '../data/portfolioData'
import { useTheme } from '../hooks/useTheme'

export function Navbar({ name }: { name: string }) {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="container-shell nav-layout">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon"><Braces size={19} aria-hidden="true" /></span>
          <span>{name}</span>
        </Link>
        <nav id="navegacao" aria-label="Navegação principal" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button className="icon-button theme-button" type="button" aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'} onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button ref={menuButton} className="icon-button menu-toggle" type="button" aria-controls="navegacao" aria-expanded={menuOpen} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
