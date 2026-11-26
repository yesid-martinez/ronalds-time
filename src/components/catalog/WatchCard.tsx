import type { Watch } from '../../types/watch'

interface WatchCardProps {
  watch: Watch
  priority?: boolean
}

function WatchCard({ watch, priority = false }: WatchCardProps) {
  return (
    <article className="watch-card">
      <a
        className="watch-card__link"
        href={`#reloj/${watch.id}`}
        aria-label={`Ver ${watch.brand} referencia ${watch.reference}`}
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
          <h2 className="watch-card__reference">{watch.reference}</h2>
        </div>
      </a>
    </article>
  )
}

export default WatchCard
