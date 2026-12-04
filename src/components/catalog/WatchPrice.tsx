import type { WatchPrice as WatchPriceData } from '../../types/watch'

interface WatchPriceProps {
  price: WatchPriceData
  variant?: 'card' | 'detail'
}

const priceFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

function formatWatchPrice(amount: number) {
  return priceFormatter.format(amount)
}

function WatchPrice({ price, variant = 'card' }: WatchPriceProps) {
  return (
    <p className={`watch-price watch-price--${variant}`}>
      <span className="watch-price__group">
        <strong className="watch-price__regular-price">
          {formatWatchPrice(price.regular)}
        </strong>
      </span>
    </p>
  )
}

export default WatchPrice
