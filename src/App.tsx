import { useEffect, useState } from 'react'
import './App.css'
import type { Watch } from './types/watch'
import CatalogFilters, {
  type BrandFilter,
} from './components/catalog/CatalogFilters'
import WatchDetail from './components/catalog/WatchDetail'
import WatchCard from './components/catalog/WatchCard'
import SiteHeader from './components/catalog/SiteHeader'
import { getWatches } from './data/catalog'

const catalogWatches = getWatches()

function getWatchIdFromHash(hash: string) {
  const match = hash.match(/^#reloj\/(.+)$/)
  return match?.[1] ?? null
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
  const mode =
    window.location.pathname.replace(/\/+$/, '') === '/blackfriday'
      ? 'blackfriday'
      : 'catalog'
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState<BrandFilter>('all')
  const [collection, setCollection] = useState('all')
  const [selectedWatchId, setSelectedWatchId] = useState(() =>
    getWatchIdFromHash(window.location.hash),
  )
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
    }
  }, [selectedWatchId])

  const selectedWatch = catalogWatches.find(
    (watch) => watch.id === selectedWatchId,
  )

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

  if (selectedWatch) {
    return (
      <div className="site-shell">
        <SiteHeader mode={mode} selectedWatchId={selectedWatch.id} />
        <WatchDetail
          key={selectedWatch.id}
          watch={selectedWatch}
          relatedWatches={getRelatedWatches(selectedWatch)}
          mode={mode}
        />
      </div>
    )
  }

  if (selectedWatchId) {
    return (
      <div className="site-shell">
        <SiteHeader mode={mode} />
        <main className="watch-detail">
          <a className="watch-detail__back" href="#catalogo">
            Volver al catálogo
          </a>
          <section className="catalog-empty">
            <h1>No encontramos ese reloj</h1>
            <p>Puede que el modelo ya no esté disponible en el catálogo.</p>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="site-shell">
      <SiteHeader mode={mode} />

      <main className="catalog-page" id="catalogo">
        <section className="catalog-intro" aria-labelledby="catalog-title">
          <h1 id="catalog-title">Relojería Invicta y TechnoMarine</h1>
          <p>Explora nuestros modelos disponibles.</p>
        </section>

        <CatalogFilters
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
                  mode={mode}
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
    </div>
  )
}

export default App
