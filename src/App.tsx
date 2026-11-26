import { useEffect, useState } from 'react'
import './App.css'
import CatalogFilters, {
  type BrandFilter,
} from './components/catalog/CatalogFilters'
import WatchDetail from './components/catalog/WatchDetail'
import WatchCard from './components/catalog/WatchCard'
import { getWatches } from './data/catalog'
import brandLogo from './assets/rt-logo-m-sin-fondo-webp.webp'

const catalogWatches = getWatches()

function getWatchIdFromHash(hash: string) {
  const match = hash.match(/^#reloj\/(.+)$/)
  return match?.[1] ?? null
}

function App() {
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState<BrandFilter>('all')
  const [selectedWatchId, setSelectedWatchId] = useState(() =>
    getWatchIdFromHash(window.location.hash),
  )
  const normalizedQuery = query.trim().toLocaleLowerCase('es')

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
    }
  }, [selectedWatchId])

  const selectedWatch = catalogWatches.find(
    (watch) => watch.id === selectedWatchId,
  )

  const visibleWatches = catalogWatches.filter((watch) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${watch.brand} ${watch.reference}`
        .toLocaleLowerCase('es')
        .includes(normalizedQuery)
    const matchesBrand = brand === 'all' || watch.brand === brand

    return matchesQuery && matchesBrand
  })

  function clearFilters() {
    setQuery('')
    setBrand('all')
  }

  if (selectedWatch) {
    return <WatchDetail key={selectedWatch.id} watch={selectedWatch} />
  }

  if (selectedWatchId) {
    return (
      <main className="watch-detail">
        <a className="watch-detail__back" href="#catalogo">
          Volver al catálogo
        </a>
        <section className="catalog-empty">
          <h1>No encontramos ese reloj</h1>
          <p>Puede que el modelo ya no esté disponible en el catálogo.</p>
        </section>
      </main>
    )
  }

  return (
    <div className="site-shell">
      <header className="brand-header">
        <img
          className="brand-header__logo"
          src={brandLogo}
          alt="Ronald's Time"
        />
      </header>

      <main className="catalog-page" id="catalogo">
        <section className="catalog-intro" aria-labelledby="catalog-title">
          <h1 id="catalog-title">Relojes para descubrir</h1>
          <p>Explora modelos de Invicta y TechnoMarine.</p>
        </section>

        <CatalogFilters
          query={query}
          brand={brand}
          onQueryChange={setQuery}
          onBrandChange={setBrand}
        />

        <section className="catalog-results" aria-labelledby="results-title">
          <div className="catalog-results__heading">
            <h2 id="results-title">Catálogo</h2>
            <p aria-live="polite" aria-atomic="true">
              {visibleWatches.length}{' '}
              {visibleWatches.length === 1 ? 'reloj' : 'relojes'}
            </p>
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
              <p>Prueba otra búsqueda o cambia el filtro de marca.</p>
              <button type="button" onClick={clearFilters}>
                Limpiar búsqueda y filtros
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
