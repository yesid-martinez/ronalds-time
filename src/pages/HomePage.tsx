import { useState } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  Watch,
  MessagesSquare,
} from 'lucide-react'
import { getWatches } from '../data/catalog'
import WatchCard from '../components/catalog/WatchCard'
import { getWhatsAppHref } from '../components/catalog/whatsapp'
import './HomePage.css'

const watches = getWatches()
const showcase = ['70101', '69663', '70571'].flatMap((ref) =>
  watches.filter((w) => w.reference === ref),
)
const picks = ['47237', '8929OB', 'TM-121154', '49024'].flatMap((ref) =>
  watches.filter((w) => w.reference === ref),
)
const featured = [...new Set([...picks, ...watches])].slice(0, 4)
const benefits = [
  { icon: Watch, label: 'Relojes originales', href: '/quienes-somos' },
  {
    icon: Truck,
    label: 'Envíos a toda Colombia',
    href: '/preguntas-frecuentes#envios',
  },
  { icon: ShieldCheck, label: '1 año de garantía', href: '/garantia' },
  {
    icon: MessagesSquare,
    label: 'Atención personalizada',
    href: getWhatsAppHref('Hola, quiero asesoría para elegir un reloj.'),
  },
]

function Showcase() {
  const [index, setIndex] = useState(0)
  const watch = showcase[index]
  const href = watch && '/catalogo#reloj/' + watch.id
  return (
    <section className={watch ? 'hero' : 'hero hero-plain'}>
      <div className="container hero-inner">
        {watch && (
          <a
            className="hero-photo"
            href={href}
            tabIndex={-1}
            aria-hidden="true"
          >
            <img src={watch.images[0].src} alt="" fetchPriority="high" />
          </a>
        )}
        <div className="hero-copy">
          <p className="eyebrow">Relojería en Bogotá</p>
          <h1>
            Relojes Invicta
            <br />
            <em>y TechnoMarine</em>
          </h1>
          <p>
            Modelos originales e importados, con asesoría personalizada y envíos
            a toda Colombia.
          </p>
          <a className="button gold" href="/catalogo">
            Explorar catálogo <ArrowRight size={19} />
          </a>
        </div>
        {watch && (
          <div className="hero-bottom">
            {showcase.length > 1 && (
              <div className="slider-controls">
                <button
                  aria-label="Reloj anterior"
                  onClick={() =>
                    setIndex((index + showcase.length - 1) % showcase.length)
                  }
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  aria-label="Reloj siguiente"
                  onClick={() => setIndex((index + 1) % showcase.length)}
                >
                  <ArrowRight size={18} />
                </button>
                <span aria-hidden="true">
                  0{index + 1}
                  <i />0{showcase.length}
                </span>
              </div>
            )}
            <a href={href} aria-live="polite" className="hero-model">
              <span>
                {watch.name}
                <small>Ref. {watch.reference}</small>
              </span>
              <ArrowUpRight size={20} />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <Showcase />
      <div className="benefits">
        <div className="container">
          {benefits.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href}>
              <Icon />
              {label}
            </a>
          ))}
        </div>
      </div>
      {featured.length > 0 && (
        <section className="container featured">
          <div className="section-heading">
            <h2>Relojes destacados</h2>
            <a href="/catalogo">
              Ver catálogo <ArrowRight size={18} />
            </a>
          </div>
          <div className="watch-grid">
            {featured.map((watch) => (
              <WatchCard key={watch.id} watch={watch} />
            ))}
          </div>
        </section>
      )}
      <section className="assistance" id="preguntas">
        <div className="container">
          <div>
            <p className="eyebrow">Compra con asesoría</p>
            <h2>¿Cuál es tu próximo reloj?</h2>
            <p>
              Elige un modelo y escríbenos desde su ficha. Te ayudamos a coordinar
              el pago y el envío a tu ciudad.
            </p>
            <a
              className="button"
              href={getWhatsAppHref(
                'Hola, quiero ayuda para elegir un reloj Invicta o TechnoMarine.',
              )}
            >
              Hablar por WhatsApp <ArrowUpRight size={18} />
            </a>
          </div>
          <nav aria-label="Guías de compra">
            <a href="/preguntas-frecuentes">
              Preguntas frecuentes <ArrowRight />
            </a>
            <a href="/garantia">
              Garantía de tu reloj <ArrowRight />
            </a>
            <a href="/resistencia-al-agua">
              Guía de resistencia al agua <ArrowRight />
            </a>
          </nav>
        </div>
      </section>
    </main>
  )
}
