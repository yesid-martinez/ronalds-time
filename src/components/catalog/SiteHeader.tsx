import type { CatalogMode } from '../../types/watch'
import brandLogo from '../../assets/rt-logo-m-sin-fondo-webp.webp'

interface SiteHeaderProps {
  mode: CatalogMode
  selectedWatchId?: string
}

function SiteHeader({ mode, selectedWatchId }: SiteHeaderProps) {
  const detailHash = selectedWatchId ? `#reloj/${selectedWatchId}` : ''
  const catalogHref = `/catalogo${detailHash}`
  const blackFridayHref = `/blackfriday${detailHash}`

  return (
    <header className="brand-header">
      <a className="brand-header__home" href="/catalogo" aria-label="Catálogo">
        <img
          className="brand-header__logo"
          src={brandLogo}
          alt="Ronald's Time"
        />
      </a>
      <nav className="catalog-nav" aria-label="Secciones del catálogo">
        <a
          href={catalogHref}
          aria-current={mode === 'catalog' ? 'page' : undefined}
        >
          Catálogo
        </a>
        <a
          href={blackFridayHref}
          aria-current={mode === 'blackfriday' ? 'page' : undefined}
        >
          Black Friday
        </a>
      </nav>
    </header>
  )
}

export default SiteHeader
