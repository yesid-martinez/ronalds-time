import type { CatalogMode, Watch } from '../../types/watch'
import WatchPrice from './WatchPrice'

interface WatchCardProps {
  watch: Watch
  mode: CatalogMode
  priority?: boolean
}

function WatchCard({ watch, mode, priority = false }: WatchCardProps) {
  return (
    <article className="watch-card">
      <a
        className="watch-card__link"
        href={`#reloj/${watch.id}`}
      >
        <div className="watch-card__image-frame">
          <img
            className="watch-card__image"
            src={watch.images[0].src}
            alt={watch.images[0].alt}
            style={{
              width: `${(watch.imageScale ?? 1) * 100}%`,
              height: `${(watch.imageScale ?? 1) * 100}%`,
            }}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
          />
        </div>
        <div className="watch-card__details">
          <p className="watch-card__brand">{watch.brand}</p>
          <h2 className="watch-card__name">{watch.name ?? watch.reference}</h2>
          {watch.name && (
            <p className="watch-card__reference">{watch.reference}</p>
          )}
          {watch.price && <WatchPrice price={watch.price} mode={mode} />}
        </div>
      </a>
    </article>
  )
}

export default WatchCard
