import { WhatsAppIcon } from '../WhatsAppIcon'
import { useRef } from 'react'
import { Menu, Search, X } from 'lucide-react'
import type { SitePage } from '../../types/watch'
import brandLogo from '../../assets/wordmark.webp'
import { getWhatsAppHref } from './whatsapp'

const links = [
  ['home', 'Inicio', '/'],
  ['catalog', 'Catálogo', '/catalogo'],
  ['about', 'Quiénes somos', '/quienes-somos'],
  ['warranty', 'Garantía', '/garantia'],
  ['help', 'Preguntas frecuentes', '/preguntas-frecuentes'],
]

function SiteHeader({ page }: { page: SitePage }) {
  const menu = useRef<HTMLDialogElement>(null)
  const navigation = links.map(([key, label, href]) => (
    <a
      key={key}
      className={key === 'about' ? 'nav-about' : undefined}
      href={href}
      aria-current={page === key ? 'page' : undefined}
    >
      {label}
    </a>
  ))
  const contact = (
    <a
      className="contact"
      href={getWhatsAppHref('Hola, quiero ayuda para elegir un reloj.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp de Ronald’s Time"
    >
      <WhatsAppIcon />
      <span>WhatsApp</span>
    </a>
  )
  return (
    <header className="header">
      <div className="container header-inner">
        <button
          className="menu-toggle icon"
          onClick={() => menu.current?.showModal()}
          aria-label="Abrir menú"
          aria-haspopup="dialog"
        >
          <Menu />
        </button>
        <a className="logo" href="/">
          <img src={brandLogo} alt="Ronald’s Time" width="150" height="50" />
        </a>
        <nav aria-label="Principal">{navigation}</nav>
        <div className="header-actions">
          <a
            className="icon"
            href="/catalogo#watch-search"
            aria-label="Buscar relojes"
          >
            <Search size={21} />
          </a>
          {contact}
        </div>
        <dialog className="menu-panel" ref={menu} aria-label="Menú">
          <div className="panel-heading">
            <strong>Menú</strong>
            <button
              className="icon"
              onClick={() => menu.current?.close()}
              aria-label="Cerrar menú"
            >
              <X />
            </button>
          </div>
          <nav
            aria-label="Navegación móvil"
            onClick={() => menu.current?.close()}
          >
            {navigation}
            <a href="/resistencia-al-agua">Resistencia al agua</a>
            {contact}
          </nav>
        </dialog>
      </div>
    </header>
  )
}
export default SiteHeader
