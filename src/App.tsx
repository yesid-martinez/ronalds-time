import { useState } from 'react'
import './App.css'
import { useNavigation } from './navigation'
import { defaults, filterCatalog, getRelatedWatches } from './data/discovery'
import CatalogFilters from './components/catalog/CatalogFilters'
import WatchDetail from './components/catalog/WatchDetail'
import WatchCard from './components/catalog/WatchCard'
import SiteFooter from './components/catalog/SiteFooter'
import SiteHeader from './components/catalog/SiteHeader'
import WaterResistanceGuide from './pages/WaterResistanceGuide'
import { HelpPage, WarrantyPage } from './pages/CustomerPages'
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

function App() {
  const { page, selectedWatchId, selectedWatch } = useNavigation(catalogWatches)
  const [filters, setFilters] = useState(defaults)

  function content() {
    if (page === 'home') return <HomePage />
    if (page === 'water-resistance') return <WaterResistanceGuide />
    if (page === 'about') return <AboutPage />
    if (page === 'help') return <HelpPage />
    if (page === 'warranty') return <WarrantyPage />
    if (selectedWatch)
      return (
        <WatchDetail
          key={selectedWatch.id}
          watch={selectedWatch}
          relatedWatches={getRelatedWatches(catalogWatches, selectedWatch)}
        />
      )
    if (selectedWatchId)
      return (
        <main className="container watch-detail">
          <a className="watch-detail__back" href="#catalogo">
            Volver al catálogo
          </a>
          <section className="catalog-empty">
            <h1>No encontramos ese reloj</h1>
            <p>Puede que el modelo ya no esté disponible en el catálogo.</p>
          </section>
        </main>
      )
    const visibleWatches = filterCatalog(catalogWatches, filters)
    return (
      <main className="container catalog-page" id="catalogo">
        <section className="catalog-intro" aria-labelledby="catalog-title">
          <h1 id="catalog-title">Catálogo de relojes</h1>

          {catalogUpdateLabel && (
            <p>
              Actualizado el{' '}
              <time dateTime={catalogUpdatedAt}>{catalogUpdateLabel}</time>
            </p>
          )}
        </section>
        <CatalogFilters
          watches={catalogWatches}
          filters={filters}
          onChange={setFilters}
          count={visibleWatches.length}
        />
        <section className="catalog-results" aria-labelledby="results-title">
          <div className="sr-only">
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
              <button type="button" onClick={() => setFilters(defaults)}>
                Limpiar búsqueda y filtros
              </button>
            </div>
          )}
        </section>
      </main>
    )
  }

  return (
    <div className="site-shell">
      <button
        className="skip"
        onClick={() => document.getElementById('contenido')?.focus()}
      >
        Saltar al contenido
      </button>
      <SiteHeader page={page} />
      <div id="contenido" tabIndex={-1}>
        {content()}
      </div>
      <SiteFooter />
    </div>
  )
}

export default App
