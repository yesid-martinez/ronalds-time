import './WaterResistanceGuide.css'
import desktopWaterResistanceImage from '../assets/resistencia-al-agua-desktop.webp'
import mobileWaterResistanceImage from '../assets/resistencia-al-agua-mobile.webp'

interface WaterResistanceLevel {
  id: string
  title: string
  pressure: string
  summary: string
  suitableFor: string[]
  avoid: string[]
  note?: string
  features?: string[]
  optional?: boolean
}

const levels: WaterResistanceLevel[] = [
  {
    id: '30m',
    title: '30 metros',
    pressure: '3 BAR · 3 ATM',
    summary:
      'Uso cotidiano y protección básica. Es común en relojes casuales y formales, y ayuda frente a exposiciones accidentales al agua.',
    suitableFor: [
      'Salpicaduras ocasionales.',
      'Lluvia ligera.',
      'Lavarse las manos, evitando el contacto directo y prolongado.',
    ],
    avoid: [
      'Ducharse o bañarse.',
      'Nadar o sumergir el reloj intencionalmente.',
      'Chorros de agua a presión.',
    ],
  },
  {
    id: '50m',
    title: '50 metros',
    pressure: '5 BAR · 5 ATM',
    summary:
      'Protege frente a salpicaduras y lluvia, pero no es para nadar ni sumergir el reloj.',
    suitableFor: ['Salpicaduras y lluvia.'],
    avoid: ['Nadar, ducharse o sumergir el reloj intencionalmente.', 'Bucear.'],
  },
  {
    id: '100m',
    title: '100 metros',
    pressure: '10 BAR · 10 ATM',
    summary:
      'Desde 100 metros suele ser posible nadar y usar el reloj en el agua para actividades recreativas. Confirma siempre las recomendaciones del fabricante.',
    suitableFor: [
      'Nadar en piscina y realizar natación recreativa.',
      'Actividades acuáticas superficiales.',
      'Snorkel, si el fabricante lo permite.',
    ],
    avoid: [
      'Buceo autónomo con tanque, salvo que el reloj esté diseñado y certificado para ello.',
    ],
  },
  {
    id: '200m',
    title: '200 metros',
    pressure: '20 BAR · 20 ATM',
    summary:
      'Frecuente en relojes deportivos y algunos relojes de buceo. Puede servir para buceo recreativo si el reloj fue diseñado y homologado para esa actividad.',
    suitableFor: [
      'Actividades acuáticas exigentes.',
      'Buceo recreativo únicamente con un reloj específicamente diseñado y homologado.',
    ],
    avoid: [
      'Interpretar la cifra por sí sola como certificación de buceo.',
      'Usarlo fuera de las condiciones que indique el fabricante.',
    ],
    features: [
      'Corona enroscable.',
      'Fondo de caja con cierre seguro.',
      'Cristal y juntas diseñados para soportar mayor presión.',
      'Construcción de caja más robusta.',
    ],
  },
  {
    id: '300m',
    optional: true,
    title: '300 metros',
    pressure: '30 BAR · 30 ATM',
    summary:
      'Una construcción especializada para condiciones de presión más exigentes. La resistencia depende del diseño y sellado integral, no solo del número.',
    suitableFor: [
      'Buceo cuando el reloj está diseñado y certificado para la actividad prevista.',
    ],
    avoid: [
      'Confundir una indicación de 300 metros con una certificación para buceo profesional.',
    ],
    features: [
      'Puede incorporar corona y fondo enroscables.',
      'Sistemas de sellado reforzados.',
      'Cristales y caja de construcción robusta.',
      'Sistemas adicionales de protección.',
    ],
  },
  {
    id: '600m',
    optional: true,
    title: '600 metros o más',
    pressure: '≈ 60 BAR · 60 ATM o superior',
    summary:
      'Relojes de 600, 1.000, 3.000 metros e incluso más representan retos de ingeniería en materiales, sellado y construcción.',
    suitableFor: [
      'Usos especializados para los que el modelo fue diseñado y certificado.',
    ],
    avoid: [
      'Elegir una cifra extrema pensando que es necesaria para el uso cotidiano.',
      'Suponer que todos los modelos con esta cifra comparten la misma certificación.',
    ],
    note:
      'Para la mayoría de las personas, una resistencia tan alta no es necesaria; suele reflejar el desarrollo de relojes especializados para condiciones extremas.',
  },
]

const equivalences = [
  ['3 BAR', '3 ATM', '≈ 30 m'],
  ['5 BAR', '5 ATM', '≈ 50 m'],
  ['10 BAR', '10 ATM', '≈ 100 m'],
  ['20 BAR', '20 ATM', '≈ 200 m'],
  ['30 BAR', '30 ATM', '≈ 300 m'],
]

function WaterResistanceLevelCard({
  level,
}: {
  level: WaterResistanceLevel
}) {
  return (
    <section
      className="water-guide__level"
      id={`resistencia-${level.id}`}
      aria-labelledby={`resistencia-${level.id}-title`}
    >
      <header className="water-guide__level-header">
        <h3 id={`resistencia-${level.id}-title`}>{level.title}</h3>
        <p>{level.pressure}</p>
      </header>
      <p className="water-guide__level-summary">{level.summary}</p>

      <div className="water-guide__level-guidance">
        <div>
          <h4>Adecuado para</h4>
          <ul>
            {level.suitableFor.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Evita</h4>
          <ul>
            {level.avoid.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </div>
      </div>

      {level.features && (
        <div className="water-guide__features">
          <h4>Características que puede incorporar</h4>
          <ul>
            {level.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {level.note && (
        <p className="water-guide__level-note">{level.note}</p>
      )}
    </section>
  )
}

function WaterResistanceGuide() {
  return (
    <main className="water-guide">
      <nav className="water-guide__breadcrumb" aria-label="Navegación">
        <a href="/catalogo">Volver al catálogo</a>
      </nav>

      <article>
        <header className="water-guide__hero">
          <p className="water-guide__eyebrow">Guía práctica</p>
          <h1>¿Qué significa la resistencia al agua de un reloj?</h1>
          <p>
            La resistencia al agua indica cuánta presión puede soportar un
            reloj sin que el agua entre en su mecanismo.
          </p>
          <p>
            Que indique 30, 50 o 200 metros no significa que debas sumergirlo a
            esa profundidad: son valores de pruebas controladas. Aquí puedes
            consultar qué uso suele corresponder a cada nivel.
          </p>
        </header>

        <figure className="water-guide__visual">
          <picture className="water-guide__visual-picture">
            <source
              media="(min-width: 760px)"
              srcSet={desktopWaterResistanceImage}
              width="1774"
              height="887"
            />
            <img
              className="water-guide__visual-image"
              src={mobileWaterResistanceImage}
              alt="Tabla comparativa de resistencia al agua y actividades recomendadas."
              width="1086"
              height="1448"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </figure>

        <section
          className="water-guide__section water-guide__levels"
          aria-labelledby="water-levels-title"
        >
          <p className="water-guide__eyebrow">Guía de niveles</p>
          <h2 id="water-levels-title">¿Qué actividades puedes realizar?</h2>
          <p>
            Usa estas indicaciones como orientación general. El diseño del
            reloj y las recomendaciones de su fabricante siempre tienen
            prioridad.
          </p>

          <div className="water-guide__level-list">
            {levels
              .filter((level) => !level.optional)
              .map((level) => (
                <WaterResistanceLevelCard key={level.id} level={level} />
              ))}
          </div>

          <details className="water-guide__disclosure water-guide__advanced">
            <summary>
              <h3>300 metros o más</h3>
            </summary>
            <div className="water-guide__level-list">
              {levels
                .filter((level) => level.optional)
                .map((level) => (
                  <WaterResistanceLevelCard key={level.id} level={level} />
                ))}
            </div>
          </details>
        </section>

        <section
          className="water-guide__section water-guide__care"
          aria-labelledby="water-care-title"
        >
          <p className="water-guide__eyebrow">Cuida tu reloj</p>
          <h2 id="water-care-title">Antes de acercarlo al agua</h2>
          <ul>
            <li>
              La resistencia no es permanente: las juntas y empaques se
              deterioran con el tiempo.
            </li>
            <li>
              Golpes o daños en la caja y el cristal pueden comprometer el
              sellado.
            </li>
            <li>
              No manipules la corona ni los pulsadores bajo el agua, salvo que
              el fabricante lo permita expresamente.
            </li>
            <li>
              Asegúrate de que las coronas enroscables estén bien cerradas.
            </li>
            <li>
              El agua caliente, el vapor, los jabones y los productos químicos
              pueden afectar los componentes de sellado.
            </li>
            <li>
              En relojes usados o antiguos, conviene realizar una prueba de
              hermeticidad antes de exponerlos al agua.
            </li>
            <li>
              Sigue siempre las recomendaciones específicas del fabricante.
            </li>
          </ul>
        </section>

        <details className="water-guide__section water-guide__disclosure water-guide__basics">
          <summary>
            <h2 id="water-units-title">
              BAR, ATM y metros: ¿son lo mismo?
            </h2>
          </summary>
          <p>
            Son formas relacionadas de expresar presión. <strong>BAR</strong>{' '}
            es una unidad de presión, <strong>ATM</strong> significa
            atmósferas y <strong>m</strong> muestra una equivalencia aproximada
            con la presión del agua a cierta profundidad.
          </p>
          <ul className="water-guide__equivalences">
            {equivalences.map(([bar, atm, meters]) => (
              <li key={bar}>
                <strong>{bar}</strong>
                <span>{atm}</span>
                <span>{meters}</span>
              </li>
            ))}
          </ul>
          <aside className="water-guide__notice">
            <strong>Importante:</strong> son valores de referencia medidos bajo
            condiciones controladas. No deben interpretarse como la profundidad
            real a la que puedes llevar el reloj.
          </aside>
        </details>

        <p className="water-guide__closing">
          No se trata solamente de cuántos metros resiste un reloj, sino de
          entender para qué fue diseñado.
        </p>
      </article>
    </main>
  )
}

export default WaterResistanceGuide
