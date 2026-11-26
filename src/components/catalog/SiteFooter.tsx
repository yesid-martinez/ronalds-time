import { getWhatsAppHref } from './whatsapp'

const assurances = [
  'Somos importadores directos',
  'Compras seguras',
  'Envíos a nivel nacional',
  'Garantía en todas tus compras',
]

const upcomingSections = [
  'Preguntas frecuentes',
  'Términos y condiciones',
  'Garantía',
]

function SiteFooter() {
  const contactHref = getWhatsAppHref(
    'Hola, quiero más información sobre Ronald’s Time.',
  )
  const paymentHref = getWhatsAppHref(
    'Hola, quisiera conocer los medios de pago disponibles.',
  )

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <section
          className="site-footer__assurances"
          aria-label="Beneficios de Ronald’s Time"
        >
          {assurances.map((assurance) => (
            <p className="site-footer__assurance" key={assurance}>
              <span aria-hidden="true">✓</span>
              {assurance}
            </p>
          ))}
        </section>

        <div className="site-footer__sections">
          <section className="site-footer__section">
            <h2>Información</h2>
            <ul className="site-footer__upcoming">
              {upcomingSections.map((section) => (
                <li key={section}>
                  <span>{section}</span>
                  <small>Próximamente</small>
                </li>
              ))}
            </ul>
          </section>

          <section className="site-footer__section">
            <h2>Contáctanos</h2>
            <a
              className="site-footer__contact"
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
            <h3>Redes sociales</h3>
            <p>Muy pronto compartiremos nuestros perfiles oficiales.</p>
          </section>

          <section className="site-footer__section">
            <h2>Medios de pago</h2>
            <p>
              Consulta las opciones disponibles al contactarnos. Te
              confirmaremos los medios vigentes antes de tu compra.
            </p>
            <a
              className="site-footer__contact"
              href={paymentHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar medios disponibles
            </a>
          </section>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Ronald’s Time</span>
          <nav aria-label="Enlaces del pie de página">
            <a href="/catalogo">Catálogo</a>
            <a href="/blackfriday">Black Friday</a>
            <a href="/resistencia-al-agua">Resistencia al agua</a>
            <a href="/opiniones">Opiniones</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
