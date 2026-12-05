import { useState } from 'react'
import type { Watch } from '../../types/watch'
import WatchPrice from './WatchPrice'

interface WatchCardProps {
  watch: Watch
  priority?: boolean
}

function WatchCard({ watch, priority = false }: WatchCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const needsImageContainment = ['15252', '9211', '69707'].includes(
    watch.reference,
  )
  const imageScale = watch.cardImageScale ?? watch.imageScale ?? 1

  function handleImageRef(node: HTMLImageElement | null) {
    if (node?.complete && !imageLoaded) {
      setImageLoaded(true)
    }
  }

  return (
    <article className="watch-card">
      <a
        className="watch-card__link"
        href={`#reloj/${watch.id}`}
      >
        <div
          className={`watch-card__image-frame${needsImageContainment ? ' watch-card__image-frame--contained' : ''}${imageLoaded ? ' watch-card__image-frame--loaded' : ''}`}
        >
          <span className="watch-card__skeleton" aria-hidden="true" />
          <img
            className={`watch-card__image${needsImageContainment ? ' watch-image--centered' : ''}${imageLoaded ? ' watch-card__image--loaded' : ''}`}
            ref={handleImageRef}
            src={watch.images[0].src}
            alt={watch.images[0].alt}
            style={
              needsImageContainment
                ? { transform: `scale(${imageScale})` }
                : {
                    width: `${imageScale * 100}%`,
                    height: `${imageScale * 100}%`,
                  }
            }
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)}
          />
        </div>
        <div className="watch-card__details">
          <p className="watch-card__brand">{watch.brand}</p>
          <h2 className="watch-card__name">{watch.name ?? watch.reference}</h2>
          {watch.name && (
            <p className="watch-card__reference">{watch.reference}</p>
          )}
          {watch.price && <WatchPrice price={watch.price} />}
        </div>
      </a>
    </article>
  )
}

export default WatchCard
