import { useState } from 'react'
import type { Watch } from '../../types/watch'

interface WatchDetailProps {
  watch: Watch
}

function WatchDetail({ watch }: WatchDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const selectedImage = watch.images[selectedImageIndex]
  const specifications = watch.specifications ?? []

  return (
    <main className="watch-detail">
      <a className="watch-detail__back" href="#catalogo">
        Volver al catálogo
      </a>

      <div className="watch-detail__layout">
        <section className="watch-detail__gallery" aria-label="Imágenes del reloj">
          <div className="watch-detail__main-image">
            <img src={selectedImage.src} alt={selectedImage.alt} />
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
          <h1 className="watch-detail__reference">{watch.reference}</h1>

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
    </main>
  )
}

export default WatchDetail
