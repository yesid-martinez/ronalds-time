import WatchReviews from '../components/catalog/WatchReviews'
import SocialLinks from '../components/SocialLinks'

function OpinionsPage() {
  return (
    <main className="reviews-page">
      <a className="reviews-page__back" href="/catalogo">
        Volver al catálogo
      </a>
      <header className="reviews-page__intro">
        <h1>Conoce Ronald’s Time de cerca.</h1>
        <p>
          Compartimos novedades, relojes y transmisiones en nuestros canales
          oficiales. Las recomendaciones que recibimos en redes no se publican
          aquí como reseñas verificadas.
        </p>
        <SocialLinks className="social-links--light" />
      </header>
      <WatchReviews />
    </main>
  )
}

export default OpinionsPage
