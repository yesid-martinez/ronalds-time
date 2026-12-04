import { getWhatsAppHref } from './whatsapp'
import SocialLinks from '../SocialLinks'
import PaymentMethods from '../PaymentMethods'

function SiteFooter() {
  const contactHref = getWhatsAppHref(
    'Hola, quiero más información sobre Ronald’s Time.',
  )

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__sections">
          <section className="site-footer__section">
            <h2>Ronald’s Time</h2>
            <p>Relojería de Invicta y TechnoMarine en Bogotá.</p>
            <SocialLinks className="social-links--footer" />
          </section>

          <section className="site-footer__section">
            <h2>Explora</h2>
            <nav className="site-footer__links" aria-label="Enlaces del sitio">
              <a href="/">Inicio</a>
              <a href="/catalogo">Catálogo</a>
              <a href="/#preguntas">Garantía y preguntas frecuentes</a>
              <a href="/resistencia-al-agua">Resistencia al agua</a>
              <a href="/opiniones">Opiniones</a>
              <a href="/quienes-somos">Quiénes somos</a>
            </nav>
          </section>

          <section className="site-footer__section">
            <h2>Atención y pagos</h2>
            <PaymentMethods className="payment-methods--footer" />
            <a
              className="site-footer__contact"
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
          </section>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Ronald’s Time</span>
          <span>Bogotá, Colombia</span>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
