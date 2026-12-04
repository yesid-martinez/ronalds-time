import { getWatches } from '../data/catalog'
import type { Watch } from '../types/watch'
import { getWhatsAppHref } from '../components/catalog/whatsapp'
import SocialLinks from '../components/SocialLinks'
import heroDesktop from '../assets/hero-desktop-img.webp'
import heroMobile from '../assets/hero-mobile-img.webp'
import './HomePage.css'

const catalogWatches = getWatches()
const featuredReferences = ['8929OB', '9211', 'TM-121154', '48715']
const featuredWatches = featuredReferences
  .map((reference) =>
    catalogWatches.find((watch) => watch.reference === reference),
  )
  .filter((watch): watch is Watch => watch !== undefined)

interface OpeningConcern {
  question: string
  answer: string
}

const openingConcerns: OpeningConcern[] = [
  {
    question: '¿Cómo sé que el reloj es original?',
    answer:
      'Trabajamos con relojes Invicta y TechnoMarine originales e importados. Cada ficha muestra la referencia, las fotos y las especificaciones disponibles del modelo.',
  },
  {
    question: '¿Y si no puedo verlo antes de pagar?',
    answer:
      'Puedes revisar las fotos y especificaciones del catálogo y escribirnos por WhatsApp para resolver tus dudas antes de decidir.',
  },
  {
    question: '¿Y después de la compra?',
    answer:
      'Todas las compras incluyen un año de garantía por fallas de maquinaria. Si detectas una falla, contáctanos de inmediato y no abras el reloj.',
  },
]

const benefits = [
  {
    title: 'Originales e importados',
    copy: 'Invicta y TechnoMarine con referencia, fotos y especificaciones a la vista.',
  },
  {
    title: 'Atención directa',
    copy: 'Resolvemos tus dudas por WhatsApp antes de que confirmes la compra.',
  },
  {
    title: 'Envíos a toda Colombia',
    copy: 'Despachamos desde Bogotá y coordinamos la entrega según tu destino.',
  },
  {
    title: 'Garantía de un año',
    copy: 'Cobertura por fallas de maquinaria, con revisión directa del caso.',
  },
]

const steps = [
  {
    title: 'Explora el catálogo',
    copy: 'Revisa fotos, referencias, precios y especificaciones de los modelos disponibles.',
  },
  {
    title: 'Consulta por WhatsApp',
    copy: 'Resuelve tus dudas y confirma disponibilidad, envío y medio de pago.',
  },
  {
    title: 'Confirma tu pago',
    copy: 'Elige el medio de pago y coordínalo con nosotros. Te confirmamos cuando esté recibido.',
  },
  {
    title: 'Preparamos el despacho',
    copy: 'Con el pago confirmado, el pedido se despacha el mismo día o el siguiente día hábil, según la hora. Los pagos de fin de semana salen el siguiente día hábil.',
  },
]

interface FaqItem {
  question: string
  answer: string
  link?: {
    href: string
    label: string
  }
}

const questions: FaqItem[] = [
  {
    question: '¿Los relojes son originales?',
    answer:
      'Sí. Trabajamos con relojes Invicta y TechnoMarine originales e importados. Cada ficha muestra la referencia, las fotos y las especificaciones disponibles del modelo.',
  },
  {
    question: '¿Cómo puedo comprar?',
    answer:
      'Explora el catálogo y escríbenos por WhatsApp. Confirmamos disponibilidad, envío y medio de pago antes de cerrar la compra.',
  },
  {
    question: '¿Qué medios de pago aceptan?',
    answer:
      'Nequi, Daviplata, Bre-B, tarjetas débito o crédito y link de pago. Confirmamos la opción contigo por WhatsApp.',
  },
  {
    question: '¿Hacen envíos a toda Colombia?',
    answer:
      'Sí. Despachamos desde Bogotá a todo el país. Escríbenos para confirmar el costo y los datos de entrega según tu destino.',
  },
  {
    question: '¿Cuándo se despacha mi pedido?',
    answer:
      'Con el pago confirmado, el despacho se realiza el mismo día o el siguiente día hábil, según la hora en que se confirme. Los pagos recibidos en fin de semana se despachan el siguiente día hábil. La entrega depende de la transportadora y del destino.',
  },
  {
    question: '¿Qué cubre la garantía?',
    answer:
      'Un año por fallas de maquinaria. No cubre mal uso, exposición al agua por encima de la resistencia indicada, incumplimiento de las recomendaciones de uso ni relojes que hayan sido abiertos. Si detectas una falla, contáctanos de inmediato y no abras el reloj.',
  },
  {
    question: '¿Cómo cuido la resistencia al agua?',
    answer:
      'Cada ficha indica la resistencia del modelo. Evita exponer el reloj a una profundidad o actividad superior a la indicada.',
    link: {
      href: '/resistencia-al-agua',
      label: 'Leer la guía de resistencia al agua',
    },
  },
]

function FeaturedWatchCard({ watch }: { watch: Watch }) {
  return (
    <li className="home-featured__item">
      <a
        className="home-featured__link"
        href={`/catalogo#reloj/${watch.id}`}
      >
        <div className="home-featured__media">
          <img
            src={watch.images[0].src}
            alt={watch.images[0].alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="home-featured__body">
          <p className="home-featured__brand">{watch.brand}</p>
          <h4 className="home-featured__name">
            {watch.name ?? watch.reference}
          </h4>
          <p className="home-featured__reference">{watch.reference}</p>
        </div>
      </a>
    </li>
  )
}

function HomePage() {
  const whatsappHref = getWhatsAppHref(
    'Hola, quiero ayuda para elegir un reloj Invicta o TechnoMarine.',
  )
  const paymentHref = getWhatsAppHref(
    'Hola, quiero confirmar los medios de pago disponibles.',
  )

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__media" aria-hidden="true">
          <picture>
            <source media="(min-width: 640px)" srcSet={heroDesktop} />
            <img
              src={heroMobile}
              alt=""
              width={576}
              height={926}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <div className="home-hero__copy">
          <p className="home-eyebrow">Relojería en Bogotá</p>
          <h1 id="home-title">
            Relojes Invicta y TechnoMarine originales en Colombia
          </h1>
          <p className="home-hero__lead">
            Compara modelos y especificaciones. Recibe orientación directa
            antes de elegir.
          </p>
          <div className="home-actions">
            <a className="home-button home-button--primary" href="/catalogo">
              Ver catálogo
            </a>
            <a
              className="home-button home-button--secondary"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hablar por WhatsApp
            </a>
          </div>
          <p className="home-hero__meta">
            <span>Envíos a toda Colombia</span>
            <span>Garantía de 1 año</span>
          </p>
        </div>
      </section>

      <section
        className="home-proof home-section"
        id="confianza"
        aria-labelledby="home-proof-title"
      >
        <div className="home-proof__layout">
          <div className="home-section-heading">
            <p className="home-eyebrow">Ronald’s Time</p>
            <h2 id="home-proof-title">
              Una relojería que puedes conocer antes de comprar.
            </h2>
            <p>
              Desde 2025 acompañamos a quienes buscan un reloj Invicta o
              TechnoMarine original en Bogotá y otras ciudades de Colombia.
            </p>
          </div>
          <ul className="home-proof__facts">
            <li>
              <strong>+100</strong>
              <span>referencias gestionadas</span>
            </li>
            <li>
              <strong>100%</strong>
              <span>originales e importados</span>
            </li>
            <li>
              <strong>1 año</strong>
              <span>de garantía en maquinaria</span>
            </li>
            <li>
              <strong>TikTok</strong>
              <span>transmisiones en vivo</span>
            </li>
          </ul>
        </div>
        <div className="home-proof__social">
          <p>Sigue los canales oficiales</p>
          <SocialLinks />
          <a className="home-proof__more" href="/quienes-somos">
            Conoce la relojería
          </a>
        </div>
      </section>

      <section
        className="home-problem home-section"
        id="problema"
        aria-labelledby="home-problem-title"
      >
        <div className="home-problem__layout">
          <div className="home-section-heading">
            <p className="home-eyebrow">Antes de decidir</p>
            <h2 id="home-problem-title">
              Comprar un reloj a distancia no debería dejar dudas.
            </h2>
            <p>
              Sabemos que elegir un reloj original sin verlo en persona genera
              preguntas. Estas son las que más nos hacen.
            </p>
          </div>
          <ul className="home-problem__list">
            {openingConcerns.map(({ question, answer }, index) => (
              <li key={question}>
                <span className="home-problem__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="home-benefits home-section"
        id="beneficios"
        aria-labelledby="home-benefits-title"
      >
        <div className="home-section-heading">
          <p className="home-eyebrow">Por qué Ronald’s Time</p>
          <h2 id="home-benefits-title">
            Lo que obtienes al comprar con nosotros.
          </h2>
          <p>
            Una compra clara, con información y atención directa antes y
            después de elegir.
          </p>
        </div>
        <ul className="home-benefits__grid">
          {benefits.map(({ title, copy }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ul>
        <div className="home-benefits__payments">
          <p>
            <strong>Medios de pago</strong>
            <span>
              Nequi, Daviplata, Bre-B, tarjetas débito o crédito y link de
              pago.
            </span>
          </p>
          <a
            href={paymentHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirmar por WhatsApp
          </a>
        </div>
        <div className="home-featured">
          <div className="home-featured__heading">
            <h3>Algunos modelos disponibles</h3>
            <a href="/catalogo">Ver todo el catálogo</a>
          </div>
          <ul className="home-featured__grid">
            {featuredWatches.map((watch) => (
              <FeaturedWatchCard key={watch.id} watch={watch} />
            ))}
          </ul>
        </div>
      </section>

      <section
        className="home-process home-section"
        id="como-funciona"
        aria-labelledby="home-process-title"
      >
        <div className="home-section-heading">
          <p className="home-eyebrow">Cómo funciona</p>
          <h2 id="home-process-title">
            De la elección al despacho, sin pasos confusos.
          </h2>
          <p>
            Un proceso sencillo, con la información clara antes de confirmar.
          </p>
        </div>
        <ol className="home-process__steps">
          {steps.map(({ title, copy }, index) => (
            <li key={title}>
              <span className="home-process__step" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <p className="home-process__note">
          La entrega depende de la transportadora y del destino.
        </p>
      </section>

      <section
        className="home-faq home-section"
        id="preguntas"
        aria-labelledby="home-faq-title"
      >
        <div className="home-section-heading">
          <p className="home-eyebrow">Preguntas frecuentes</p>
          <h2 id="home-faq-title">Resolvemos tus dudas antes de comprar.</h2>
          <p>Si no encuentras lo que buscas, escríbenos por WhatsApp.</p>
        </div>
        <div className="home-faq__content">
          <div className="home-faq__list">
            {questions.map(({ question, answer, link }) => (
              <details className="home-faq__item" key={question}>
                <summary>{question}</summary>
                <p>
                  {answer}
                  {link && (
                    <>
                      {' '}
                      <a href={link.href}>{link.label}</a>.
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
          <p className="home-faq__more">
            ¿Tienes otra pregunta?{' '}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
            .
          </p>
        </div>
      </section>

      <section
        className="home-final home-section"
        aria-labelledby="home-final-title"
      >
        <div>
          <p className="home-eyebrow">Ronald’s Time</p>
          <h2 id="home-final-title">Tu próximo reloj puede empezar aquí.</h2>
          <p>
            Explora el catálogo o escríbenos. Te ayudamos a elegir y a
            confirmar los detalles antes de comprar.
          </p>
          <p className="home-final__meta">
            Envíos a toda Colombia · Garantía de 1 año
          </p>
        </div>
        <div className="home-actions">
          <a className="home-button home-button--primary" href="/catalogo">
            Ver catálogo
          </a>
          <a
            className="home-button home-button--secondary"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>
    </main>
  )
}

export default HomePage
