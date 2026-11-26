import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { SitePage } from '../../types/watch'
import brandLogo from '../../assets/rt-logo-m-sin-fondo-webp.webp'

interface SiteHeaderProps {
  page: SitePage
  selectedWatchId?: string
  mobileFilters?: ReactNode
}

function SiteHeader({ page, selectedWatchId, mobileFilters }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const menuId = 'site-navigation-overlay'
  const detailHash = selectedWatchId ? `#reloj/${selectedWatchId}` : ''
  const navigationLinks = [
    {
      label: 'Catálogo',
      href: `/catalogo${detailHash}`,
      current: page === 'catalog',
    },
    {
      label: 'Black Friday',
      href: `/blackfriday${detailHash}`,
      current: page === 'blackfriday',
    },
    {
      label: 'Resistencia al agua',
      href: '/resistencia-al-agua',
      current: page === 'water-resistance',
    },
    {
      label: 'Opiniones',
      href: '/opiniones',
      current: page === 'opinions',
    },
  ]

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const menuToggle = toggleRef.current
    const previousOverflow = document.body.style.overflow
    const backgroundElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.site-shell > :not(.brand-header)',
      ),
    )
    const previousInertValues = backgroundElements.map((element) => element.inert)

    document.body.style.overflow = 'hidden'
    backgroundElements.forEach((element) => {
      element.inert = true
    })
    closeRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab' || !overlayRef.current) {
        return
      }

      const focusableElements = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])',
        ),
      ).filter((element) => element.getClientRects().length > 0)
      const firstElement = focusableElements[0]
      const lastElement = focusableElements.at(-1)

      if (!firstElement || !lastElement) {
        event.preventDefault()
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      backgroundElements.forEach((element, index) => {
        element.inert = previousInertValues[index]
      })
      menuToggle?.focus()
    }
  }, [menuOpen])

  function renderNavigation(className: string) {
    return (
      <nav className={className} aria-label="Secciones del sitio">
        {navigationLinks
          .filter((link) => link.label !== 'Black Friday')
          .map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.current ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
          ))}
      </nav>
    )
  }

  return (
    <header className="brand-header">
      <a className="brand-header__home" href="/catalogo" aria-label="Ronald's Time">
        <img
          className="brand-header__logo"
          src={brandLogo}
          alt="Ronald's Time"
        />
      </a>

      {renderNavigation('catalog-nav')}

      <button
        ref={toggleRef}
        className="catalog-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen(true)}
      >
        <span className="catalog-menu-toggle__icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        ref={overlayRef}
        className={`brand-header__overlay${menuOpen ? ' brand-header__overlay--open' : ''}`}
        id={menuId}
        role={menuOpen ? 'dialog' : undefined}
        aria-modal={menuOpen || undefined}
        aria-labelledby="site-navigation-title"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="brand-header__overlay-inner">
          <div className="brand-header__overlay-header">
            <a href="/catalogo" aria-label="Ronald's Time">
              <img src={brandLogo} alt="Ronald's Time" />
            </a>
            <button
              ref={closeRef}
              className="brand-header__close"
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <h2 className="brand-header__overlay-title" id="site-navigation-title">
            Explora Ronald’s Time
          </h2>
          {renderNavigation('brand-header__overlay-nav')}

          {mobileFilters && (
            <section
              className="brand-header__mobile-filters"
              aria-label="Filtros del catálogo"
            >
              <h3>Filtra los relojes</h3>
              {mobileFilters}
            </section>
          )}
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
