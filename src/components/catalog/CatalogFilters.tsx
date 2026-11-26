import type { WatchBrand } from '../../types/watch'

export type BrandFilter = 'all' | WatchBrand

interface CatalogFiltersProps {
  query: string
  brand: BrandFilter
  onQueryChange: (query: string) => void
  onBrandChange: (brand: BrandFilter) => void
}

function getBrandFilter(value: string): BrandFilter {
  if (value === 'Invicta' || value === 'TechnoMarine') {
    return value
  }

  return 'all'
}

function CatalogFilters({
  query,
  brand,
  onQueryChange,
  onBrandChange,
}: CatalogFiltersProps) {
  return (
    <div className="catalog-filters">
      <div className="catalog-filters__field catalog-filters__search">
        <label htmlFor="watch-search">Buscar por marca o referencia</label>
        <input
          id="watch-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Ej. Invicta o 20072"
          autoComplete="off"
        />
      </div>

      <div className="catalog-filters__field catalog-filters__brand">
        <label htmlFor="brand-filter">Marca</label>
        <select
          id="brand-filter"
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
    </div>
  )
}

export default CatalogFilters
