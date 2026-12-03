import { useState, type CSSProperties } from 'react'
import type { Watch } from '../../types/watch'
import WatchCard from './WatchCard'
import WatchPrice from './WatchPrice'
import WhatsAppLink from './WhatsAppLink'
import WatchReviews from './WatchReviews'

const desktopContainedImages = new Set([
  '14330:0',
  '14330:1',
  '14330:2',
  '49021:0',
  '8929OB:0',
  '8929OB:2',
])

type WatchImageStyle = CSSProperties & {
  '--watch-image-mobile-width'?: string
  '--watch-image-mobile-height'?: string
}

interface WatchDetailProps {
  watch: Watch
  relatedWatches: readonly Watch[]
}

function WatchDetail({ watch, relatedWatches }: WatchDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const selectedImage = watch.images[selectedImageIndex]
  const specifications = watch.specifications ?? []
  const selectedImageScale =
    selectedImage.displayScale ??
    (selectedImageIndex === 0 ? watch.imageScale : 0.68)
  const needsImageCentering =
    (selectedImageIndex === 0 &&
      ['15252', '9211', '69707'].includes(watch.reference)) ||
    (selectedImageIndex === 2 && ['9211', '15252'].includes(watch.reference))
  const useContainedImage =
    needsImageCentering || selectedImage.displayScale !== undefined
  const needsDesktopImageContainment = desktopContainedImages.has(
    `${watch.reference}:${selectedImageIndex}`,
  )
  const imageStyle: WatchImageStyle | undefined =
    selectedImageScale === undefined
      ? undefined
      : needsDesktopImageContainment
        ? {
            '--watch-image-mobile-width': `${selectedImageScale * 100}%`,
            '--watch-image-mobile-height': `${selectedImageScale * 100}%`,
          }
        : useContainedImage
          ? { transform: `scale(${selectedImageScale})` }
          : {
              width: `${selectedImageScale * 100}%`,
              height: `${selectedImageScale * 100}%`,
            }

  return (
    <main className="watch-detail">
      <a className="watch-detail__back" href="#catalogo">
        Volver al catálogo
      </a>

      <div className="watch-detail__layout">
        <section className="watch-detail__gallery" aria-label="Imágenes del reloj">
          <div
            className={`watch-detail__main-image${useContainedImage ? ' watch-detail__main-image--contained' : ''}`}
          >
            <img
              className={
                [
                  useContainedImage ? 'watch-image--centered' : '',
                  needsDesktopImageContainment
                    ? 'watch-image--desktop-contained'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ') || undefined
              }
              src={selectedImage.src}
              alt={selectedImage.alt}
              style={imageStyle}
            />
          </div>

          {watch.images.length > 1 && (
            <div className="watch-detail__thumbnails" aria-label="Elegir imagen">
              {watch.images.map((image, index) => (
                <button
                  key={image.src}
                  className="watch-detail__thumbnail"
                  type="button"
                  aria-label={`Ver imagen ${index + 1} de ${watch.brand} ${watch.reference}`}
                  aria-pressed={index === selectedImageIndex}
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <img src={image.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="watch-detail__information">
          <p className="watch-card__brand">{watch.brand}</p>
          <h1 className="watch-detail__name">{watch.name ?? watch.reference}</h1>
          {watch.name && (
            <p className="watch-detail__reference">{watch.reference}</p>
          )}
          {watch.price && (
            <WatchPrice price={watch.price} variant="detail" />
          )}
          <WhatsAppLink watch={watch} />

          <section
            className="watch-detail__specifications"
            aria-labelledby="watch-specifications-title"
          >
            <h2 id="watch-specifications-title">Especificaciones</h2>
            {specifications.length > 0 ? (
              <dl>
                {specifications.map((specification) => (
                  <div key={specification.label}>
                    <dt>{specification.label}</dt>
                    <dd>{specification.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>
                Aún no hay especificaciones confirmadas para este modelo.
              </p>
            )}
          </section>
        </section>
      </div>
      <WatchReviews subject={watch.name ?? watch.reference} />
      <section
        className="watch-detail__related"
        aria-labelledby="related-watches-title"
      >
        <h2 id="related-watches-title">
          Relojes que también te pueden interesar
        </h2>
        <div className="watch-grid">
          {relatedWatches.map((relatedWatch) => (
            <WatchCard
              key={relatedWatch.id}
              watch={relatedWatch}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default WatchDetail
