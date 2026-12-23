import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useRef } from 'react'
import { defaults, type Filters } from '../../data/discovery'
import type { Watch } from '../../types/watch'

const labels = {
  query: 'Buscar',
  brand: 'Marca',
  collection: 'Colección',
  movement: 'Movimiento',
  size: 'Diámetro de caja',
  audience: 'Género',
}
type Key = keyof typeof labels
const facets = ['brand', 'collection', 'movement', 'size', 'audience'] as const

interface Props {
  watches: readonly Watch[]
  filters: Filters
  onChange: (next: Filters) => void
  count: number
}

function unique(values: (string | undefined)[]) {
  return Array.from(new Set(values.filter((v): v is string => !!v))).sort(
    (a, b) => a.localeCompare(b, 'es', { numeric: true }),
  )
}

function display(key: Key, value: string) {
  if (key === 'size') return value.replace('.', ',') + ' mm'
  return value
}

export default function CatalogFilters({
  watches,
  filters,
  onChange,
  count,
}: Props) {
  const panel = useRef<HTMLDialogElement>(null)
  const active = (Object.keys(labels) as Key[]).filter((k) => filters[k])
  const result = count === 1 ? '1 reloj' : `${count} relojes`

  function change(key: keyof Filters, value: string) {
    const next = { ...filters, [key]: value }
    if (key === 'brand') next.collection = ''
    onChange(next)
  }

  return (
    <>
      <div className="tools">
        <div className="search">
          <Search size={19} />
          <input
            id="watch-search"
            type="search"
            aria-label="Buscar por marca, modelo o referencia"
            placeholder="Buscar modelo o referencia"
            value={filters.query}
            onChange={(e) => change('query', e.target.value)}
          />
        </div>
        <button
          type="button"
          onClick={() => panel.current?.showModal()}
          aria-haspopup="dialog"
        >
          <SlidersHorizontal size={18} /> Filtros
          {active.length ? ` (${active.length})` : ''}
        </button>
        <select
          aria-label="Ordenar por"
          value={filters.sort}
          onChange={(e) => change('sort', e.target.value)}
        >
          <option value="">Ordenar por</option>
          <option value="asc">Menor precio</option>
          <option value="desc">Mayor precio</option>
        </select>
      </div>
      <dialog
        className="filter-panel"
        ref={panel}
        aria-labelledby="filter-title"
      >
        <div className="panel-heading">
          <h2 id="filter-title">Filtros</h2>
          <button
            onClick={() => panel.current?.close()}
            aria-label="Cerrar filtros"
            className="icon"
          >
            <X />
          </button>
        </div>
        <div className="filter-fields">
          <p className="filter-hint">
            Los filtros solo incluyen relojes con ese dato confirmado.
          </p>
          {facets.map((key) => {
            const candidates =
              key === 'collection' && filters.brand
                ? watches.filter((w) => w.brand === filters.brand)
                : watches
            const options = unique(
              candidates.map((w) =>
                key === 'size' ? w.diameter?.toString() : w[key],
              ),
            )
            return (
              options.length > 0 && (
                <label key={key}>
                  {labels[key]}
                  <select
                    id={key + '-filter'}
                    value={filters[key]}
                    onChange={(e) => change(key, e.target.value)}
                  >
                    <option value="">Cualquiera</option>
                    {options.map((v) => (
                      <option value={v} key={v}>
                        {display(key, v)}
                      </option>
                    ))}
                  </select>
                </label>
              )
            )
          })}
        </div>
        <div className="panel-actions">
          <button onClick={() => onChange(defaults)}>Limpiar</button>
          <button className="button" onClick={() => panel.current?.close()}>
            Ver {result}
          </button>
        </div>
      </dialog>
      <div className="active-filters">
        <span role="status">{result}</span>
        {active.map((key) => (
          <button key={key} onClick={() => change(key, '')}>
            {labels[key]} · {display(key, filters[key])} ×
          </button>
        ))}
        {(active.length > 0 || filters.sort) && (
          <button onClick={() => onChange(defaults)}>Restablecer</button>
        )}
      </div>
    </>
  )
}
