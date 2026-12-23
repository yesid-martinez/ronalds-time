import type { Watch } from '../../types/watch'
import WatchPrice from './WatchPrice'
import { availability } from './availability'

export default function WatchCard({
  watch,
  priority = false,
}: {
  watch: Watch
  priority?: boolean
}) {
  const photo = watch.images[0]
  const summary = [
    watch.diameter && watch.diameter.toLocaleString('es-CO') + ' mm',
    watch.movement,
  ].filter(Boolean)
  return (
    <article className="watch-card">
      <a className="watch-card__link" href={'/catalogo#reloj/' + watch.id}>
        <div className="card-photo">
          <img
            src={photo.src}
            alt={photo.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            style={{
              height:
                (watch.cardImageScale ?? watch.imageScale ?? 0.9) * 100 + '%',
            }}
          />
        </div>
        <div className="card-line">
          <span>{watch.brand}</span>
          <span>Ref. {watch.reference}</span>
        </div>
        <h3>{watch.name}</h3>
        {summary.length > 0 && <p className="summary">{summary.join(' · ')}</p>}
        {watch.price ? (
          <WatchPrice price={watch.price} />
        ) : (
          <p>Consultar precio</p>
        )}
        <small className="stock" data-state={watch.availability}>
          {availability[watch.availability].label}
        </small>
      </a>
    </article>
  )
}
