import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Expand,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react'
import type { Watch } from '../../types/watch'
import WatchCard from './WatchCard'
import WatchPrice from './WatchPrice'
import WhatsAppLink from './WhatsAppLink'
import { availability } from './availability'

function Gallery({ watch }: { watch: Watch }) {
  const [index, setIndex] = useState(0)
  const zoom = useRef<HTMLDialogElement>(null)
  const photo = watch.images[index]
  const scale =
    photo.displayScale ?? (index === 0 ? watch.imageScale : 0.78) ?? 0.94
  const thumbs = watch.images.length > 1 && (
    <div className="thumbs">
      {watch.images.map((image, i) => (
        <button
          key={image.src}
          className="watch-detail__thumbnail"
          aria-pressed={index === i}
          aria-label={`Ver imagen ${i + 1}`}
          onClick={() => setIndex(i)}
        >
          <img src={image.src} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  )
  return (
    <section className="gallery" aria-label="Imágenes del reloj">
      <button
        className="main-image"
        aria-label="Ampliar imagen"
        onClick={() => zoom.current?.showModal()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          style={{ height: scale * 100 + '%' }}
          fetchPriority="high"
        />
        <Expand size={20} />
      </button>
      {thumbs}
      <dialog ref={zoom} className="zoom" aria-label="Galería ampliada">
        <button
          className="icon"
          aria-label="Cerrar ampliación"
          onClick={() => zoom.current?.close()}
        >
          <X />
        </button>
        <img src={photo.src} alt={photo.alt} />
        {thumbs}
      </dialog>
    </section>
  )
}

export default function WatchDetail({
  watch,
  relatedWatches,
}: {
  watch: Watch
  relatedWatches: readonly Watch[]
}) {
  return (
    <main className="container watch-detail">
      <a className="watch-detail__back" href="/catalogo">
        <ArrowLeft size={17} /> Volver al catálogo
      </a>
      <div className="detail-layout">
        <Gallery watch={watch} />
        <div className="detail-info">
          <p className="eyebrow">
            {watch.brand} · Ref. {watch.reference}
          </p>
          <h1>{watch.name}</h1>
          {watch.price ? (
            <WatchPrice price={watch.price} variant="detail" />
          ) : (
            <p>Precio por confirmar</p>
          )}
          <p className="stock" data-state={watch.availability}>
            {availability[watch.availability].label}
            {watch.availability === 'available' && ' · Entrega inmediata'}
          </p>
          <WhatsAppLink watch={watch} />
          <div className="service">
            <a href="/preguntas-frecuentes#envios">
              <Truck />
              Envíos a toda Colombia. Consulta el costo según tu destino.
            </a>
            <a href="/garantia">
              <ShieldCheck />1 año de garantía por fallas de maquinaria{' '}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <details open>
            <summary>Especificaciones</summary>
            {watch.specifications.length ? (
              <dl>
                {watch.specifications.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>
                Consulta las características de esta referencia por WhatsApp.
              </p>
            )}
            {watch.source && (
              <a href={watch.source} target="_blank" rel="noopener noreferrer">
                Ficha del fabricante ↗
              </a>
            )}
          </details>
          <details>
            <summary>Originalidad y empaque</summary>
            <p>
              Este reloj es original e importado y viene con su caja. Puedes
              comparar las fotos y la referencia con la ficha del fabricante.
            </p>
          </details>
          <details>
            <summary>Pago y envío</summary>
            <p>
              Acuerda el total y el medio de pago por WhatsApp.{' '}
              {watch.availability === 'incoming'
                ? 'Consulta la fecha de llegada antes de coordinar el envío.'
                : 'Al confirmar el pago, despachamos ese día o el siguiente día hábil, según la hora. Los pagos de fin de semana se despachan el siguiente día hábil.'}
            </p>
            <a href="/preguntas-frecuentes">Ver preguntas frecuentes</a>
          </details>
          <a className="guide-link" href="/resistencia-al-agua">
            Guía de resistencia al agua
          </a>
        </div>
      </div>
      {relatedWatches.length > 0 && (
        <section className="related">
          <h2>También te puede interesar</h2>
          <div className="watch-grid">
            {relatedWatches.map((w) => (
              <WatchCard key={w.id} watch={w} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
