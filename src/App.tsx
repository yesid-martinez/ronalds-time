import { useEffect, useState } from 'react'
import './App.css'
import type { SitePage, Watch } from './types/watch'
import CatalogFilters, {
  type BrandFilter,
} from './components/catalog/CatalogFilters'
import WatchDetail from './components/catalog/WatchDetail'
import WatchCard from './components/catalog/WatchCard'
import SiteFooter from './components/catalog/SiteFooter'
import SiteHeader from './components/catalog/SiteHeader'
import WaterResistanceGuide from './pages/WaterResistanceGuide'
import OpinionsPage from './pages/OpinionsPage'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import { catalogUpdatedAt, getWatches } from './data/catalog'

const catalogWatches = getWatches()
const catalogUpdateDate = new Date(catalogUpdatedAt)
const catalogUpdateLabel = Number.isNaN(catalogUpdateDate.getTime())
  ? null
  : new Intl.DateTimeFormat('es-CO', {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(catalogUpdateDate)

function getWatchIdFromHash(hash: string) {
  const match = hash.match(/^#reloj\/(.+)$/)
  return match?.[1] ?? null
}

function getSitePage(pathname: string): SitePage {
  const path = pathname.replace(/\/+$/, '') || '/'

  if (path === '/') {
    return 'home'
  }

  if (path === '/catalogo') {
    return 'catalog'
  }

  if (path === '/resistencia-al-agua') {
    return 'water-resistance'
  }

  if (path === '/opiniones') {
    return 'opinions'
  }

  if (path === '/quienes-somos') {
    return 'about'
  }

  return 'catalog'
}

function getRelatedWatches(watch: Watch) {
  const currentIndex = catalogWatches.findIndex(
    (candidate) => candidate.id === watch.id,
  )
  const followingWatches = [
    ...catalogWatches.slice(currentIndex + 1),
    ...catalogWatches.slice(0, currentIndex),
  ]

  const sameCollection = watch.collection
    ? followingWatches.filter(
        (candidate) => candidate.collection === watch.collection,
      )
    : []
  const sameCollectionLimit = sameCollection.length > 2 ? 2 : 1
  const otherCollectionsFromBrand = followingWatches.filter(
    (candidate) =>
      candidate.brand === watch.brand &&
      (!watch.collection || candidate.collection !== watch.collection),
  )
  const otherBrands = followingWatches.filter(
    (candidate) => candidate.brand !== watch.brand,
  )
  const candidates = [
    ...sameCollection.slice(0, sameCollectionLimit),
    ...otherCollectionsFromBrand,
    ...otherBrands,
  ]

  return candidates.slice(0, 3)
}

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const page = getSitePage(pathname)
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState<BrandFilter>('all')
  const [collection, setCollection] = useState('all')
  const [selectedWatchId, setSelectedWatchId] = useState(() =>
    getWatchIdFromHash(window.location.hash),
  )

  useEffect(() => {
    if (pathname.replace(/\/+$/, '') === '/blackfriday') {
      window.history.replaceState(
        null,
        '',
        `/catalogo${window.location.search}${window.location.hash}`,
      )
    }
  }, [pathname])

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return

      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
      const nextPath = url.pathname.replace(/\/+$/, '') || '/'
      if (
        nextPath === currentPath &&
        url.search === window.location.search
      ) {
        if (url.hash) return
        event.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      event.preventDefault()
      window.history.pushState(
        null,
        '',
        `${url.pathname}${url.search}${url.hash}`,
      )
      setPathname(url.pathname)
      setSelectedWatchId(getWatchIdFromHash(url.hash))
    }

    function handlePopState() {
      setPathname(window.location.pathname)
      setSelectedWatchId(getWatchIdFromHash(window.location.hash))
    }

    document.addEventListener('click', handleDocumentClick)
    window.addEventListener('popstate', handlePopState)

    return () => {
      document.removeEventListener('click', handleDocumentClick)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  const normalizedQuery = query.trim().toLocaleLowerCase('es')
  const collections = [
    ...new Set(
      catalogWatches
        .filter((watch) => brand === 'all' || watch.brand === brand)
        .flatMap((watch) => (watch.collection ? [watch.collection] : [])),
    ),
  ].sort((a, b) => a.localeCompare(b, 'es'))

  useEffect(() => {
    function syncSelectedWatch() {
      setSelectedWatchId(getWatchIdFromHash(window.location.hash))
    }

    window.addEventListener('hashchange', syncSelectedWatch)
    return () => window.removeEventListener('hashchange', syncSelectedWatch)
  }, [])

  useEffect(() => {
    if (selectedWatchId) {
      window.scrollTo(0, 0)
      return
    }

    if (window.location.hash) {
      const elementId = decodeURIComponent(window.location.hash.slice(1))
      const frame = requestAnimationFrame(() => {
        document.getElementById(elementId)?.scrollIntoView({ block: 'start' })
      })

      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo(0, 0)
  }, [pathname, selectedWatchId])

  const selectedWatch = catalogWatches.find(
    (watch) => watch.id === selectedWatchId,
  )

  useEffect(() => {
    const metadata = {
      home: {
        title: "Relojería Ronald's Time | Invicta y TechnoMarine",
        description:
          'Encuentra relojes Invicta y TechnoMarine originales e importados en Colombia. Explora modelos, precios y especificaciones con atención directa.',
      },
      catalog: {
        title: "Catálogo de relojes Invicta y TechnoMarine | Ronald's Time",
        description:
          'Explora relojes Invicta y TechnoMarine disponibles. Consulta modelos, precios y especificaciones con atención directa por WhatsApp.',
      },
      'water-resistance': {
        title: "Guía de resistencia al agua para relojes | Ronald's Time",
        description:
          'Aprende qué significan los valores BAR, ATM y metros y cómo cuidar la resistencia al agua de tu reloj.',
      },
      opinions: {
        title: "Redes y opiniones | Ronald's Time",
        description:
          'Conoce los canales oficiales de Ronald’s Time, nuevas referencias y transmisiones en vivo.',
      },
      about: {
        title: "Quiénes somos | Ronald's Time",
        description:
          'Conoce Ronald’s Time, relojería de Invicta y TechnoMarine en Bogotá desde 2025.',
      },
    } satisfies Record<SitePage, { title: string; description: string }>
    const watchTitle = selectedWatch
      ? `${selectedWatch.name ?? selectedWatch.reference} ${selectedWatch.reference} | Ronald's Time`
      : undefined
    const title = watchTitle ?? metadata[page].title
    const description = selectedWatch
      ? `Consulta el reloj ${selectedWatch.name ?? selectedWatch.reference} referencia ${selectedWatch.reference}, sus fotos, precio y especificaciones en Ronald's Time.`
      : metadata[page].description

    document.title = title
    const descriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (descriptionTag) descriptionTag.content = description

    const openGraphTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    )
    const openGraphDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    )
    const twitterTitle = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    )
    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    )
    if (openGraphTitle) openGraphTitle.content = title
    if (openGraphDescription) openGraphDescription.content = description
    if (twitterTitle) twitterTitle.content = title
    if (twitterDescription) twitterDescription.content = description
  }, [page, selectedWatch])

  const visibleWatches = catalogWatches.filter((watch) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${watch.brand} ${watch.collection ?? ''} ${watch.name ?? ''} ${watch.reference}`
        .toLocaleLowerCase('es')
        .includes(normalizedQuery)
    const matchesBrand = brand === 'all' || watch.brand === brand
    const matchesCollection =
      collection === 'all' || watch.collection === collection

    return matchesQuery && matchesBrand && matchesCollection
  })

  function clearFilters() {
    setQuery('')
    setBrand('all')
    setCollection('all')
  }

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery)
    if (nextQuery.trim()) {
      setBrand('all')
      setCollection('all')
    }
  }

  function handleBrandChange(nextBrand: BrandFilter) {
    setBrand(nextBrand)
    setQuery('')
    setCollection('all')
  }

  if (page === 'water-resistance') {
    return (
      <div className="site-shell">
        <SiteHeader page={page} />
        <WaterResistanceGuide />
        <SiteFooter />
      </div>
    )
  }

  if (page === 'opinions') {
    return (
      <div className="site-shell">
        <SiteHeader page={page} />
        <OpinionsPage />
        <SiteFooter />
      </div>
    )
  }

  if (page === 'about') {
    return (
      <div className="site-shell">
        <SiteHeader page={page} />
        <AboutPage />
        <SiteFooter />
      </div>
    )
  }

  if (page === 'home') {
    return (
      <div className="site-shell">
        <SiteHeader page={page} />
        <HomePage />
        <SiteFooter />
      </div>
    )
  }

  if (selectedWatch) {
    return (
      <div className="site-shell">
        <SiteHeader page={page} selectedWatchId={selectedWatch.id} />
        <WatchDetail
          key={selectedWatch.id}
          watch={selectedWatch}
          relatedWatches={getRelatedWatches(selectedWatch)}
        />
        <SiteFooter />
      </div>
    )
  }

  if (selectedWatchId) {
    return (
      <div className="site-shell">
        <SiteHeader page={page} />
        <main className="watch-detail">
          <a className="watch-detail__back" href="#catalogo">
            Volver al catálogo
          </a>
          <section className="catalog-empty">
            <h1>No encontramos ese reloj</h1>
            <p>Puede que el modelo ya no esté disponible en el catálogo.</p>
          </section>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="site-shell">
      <SiteHeader
        page={page}
        mobileFilters={
          <CatalogFilters
            variant="mobile-facets"
            query={query}
            brand={brand}
            collection={collection}
            collections={collections}
            onQueryChange={handleQueryChange}
            onBrandChange={handleBrandChange}
            onCollectionChange={setCollection}
          />
        }
      />

      <main className="catalog-page" id="catalogo">
        <section className="catalog-intro" aria-labelledby="catalog-title">
          <p className="catalog-intro__eyebrow">Catálogo</p>
          <h1 id="catalog-title">Relojería Invicta y TechnoMarine</h1>
          <p>Explora nuestros modelos disponibles.</p>
          {catalogUpdateLabel && (
            <p>
              Catálogo actualizado el{' '}
              <time dateTime={catalogUpdatedAt}>{catalogUpdateLabel}</time>
            </p>
          )}
        </section>

        <CatalogFilters
          variant="full"
          query={query}
          brand={brand}
          collection={collection}
          collections={collections}
          onQueryChange={handleQueryChange}
          onBrandChange={handleBrandChange}
          onCollectionChange={setCollection}
        />

        <section className="catalog-results" aria-labelledby="results-title">
          <div className="catalog-results__heading">
            <h2 id="results-title">Catálogo</h2>
          </div>

          {visibleWatches.length > 0 ? (
            <div className="watch-grid">
              {visibleWatches.map((watch, index) => (
                <WatchCard
                  key={watch.id}
                  watch={watch}
                  priority={index === 0}
                />
              ))}
            </div>
          ) : (
            <div className="catalog-empty">
              <h3>No encontramos relojes</h3>
              <p>Prueba otra búsqueda o ajusta los filtros.</p>
              <button type="button" onClick={clearFilters}>
                Limpiar búsqueda y filtros
              </button>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
