import type {
  CatalogMode,
  WatchPrice as WatchPriceData,
} from '../../types/watch'

interface WatchPriceProps {
  price: WatchPriceData
  variant?: 'card' | 'detail'
  mode: CatalogMode
}

const priceFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 2,
})

function formatWatchPrice(amount: number) {
  return priceFormatter.format(amount)
}

function WatchPrice({
  price,
  variant = 'card',
  mode,
}: WatchPriceProps) {
  return (
    <p className={`watch-price watch-price--${variant}`}>
      {mode === 'blackfriday' ? (
        <>
          <span className="watch-price__group">
            <span className="watch-price__label">Precio normal</span>
            <del className="watch-price__regular">
              {formatWatchPrice(price.regular)}
            </del>
          </span>
          <span className="watch-price__group">
            <span className="watch-price__label">Precio Black Friday</span>
            <strong className="watch-price__promotional">
              {formatWatchPrice(price.promotional)}
            </strong>
          </span>
        </>
      ) : (
        <span className="watch-price__group">
          <span className="watch-price__label">Precio normal</span>
          <strong className="watch-price__regular-price">
            {formatWatchPrice(price.regular)}
          </strong>
        </span>
      )}
    </p>
  )
}

export default WatchPrice
