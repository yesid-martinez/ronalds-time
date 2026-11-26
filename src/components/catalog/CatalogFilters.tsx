import type { WatchBrand } from '../../types/watch'

export type BrandFilter = 'all' | WatchBrand

interface CatalogFiltersProps {
  variant?: 'full' | 'mobile-facets'
  query: string
  brand: BrandFilter
  collection: string
  collections: readonly string[]
  onQueryChange: (query: string) => void
  onBrandChange: (brand: BrandFilter) => void
  onCollectionChange: (collection: string) => void
}

function getBrandFilter(value: string): BrandFilter {
  if (value === 'Invicta' || value === 'TechnoMarine') {
    return value
  }

  return 'all'
}

function getCollectionFilter(
  value: string,
  collections: readonly string[],
): string {
  return collections.includes(value) ? value : 'all'
}

function CatalogFilters({
  variant = 'full',
  query,
  brand,
  collection,
  collections,
  onQueryChange,
  onBrandChange,
  onCollectionChange,
}: CatalogFiltersProps) {
  const idPrefix = variant === 'mobile-facets' ? 'mobile-' : ''

  return (
    <div className={`catalog-filters catalog-filters--${variant}`}>
      <div className="catalog-filters__field catalog-filters__search">
        <label htmlFor={`${idPrefix}watch-search`}>
          Buscar por colección, modelo o referencia
        </label>
        <input
          id={`${idPrefix}watch-search`}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Ej. Pro Diver, S1 Rally o 20072"
          autoComplete="off"
        />
      </div>

      <div className="catalog-filters__field catalog-filters__brand">
        <label htmlFor={`${idPrefix}brand-filter`}>Filtrar por marca</label>
        <select
          id={`${idPrefix}brand-filter`}
          value={brand}
          onChange={(event) =>
            onBrandChange(getBrandFilter(event.currentTarget.value))
          }
        >
          <option value="all">Todas las marcas</option>
          <option value="Invicta">Invicta</option>
          <option value="TechnoMarine">TechnoMarine</option>
        </select>
      </div>

      <div className="catalog-filters__field catalog-filters__collection">
        <label htmlFor={`${idPrefix}collection-filter`}>
          Filtrar por colección
        </label>
        <select
          id={`${idPrefix}collection-filter`}
          value={collection}
          onChange={(event) =>
            onCollectionChange(
              getCollectionFilter(event.currentTarget.value, collections),
            )
          }
        >
          <option value="all">Todas las colecciones</option>
          {collections.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default CatalogFilters
