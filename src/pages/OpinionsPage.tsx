import WatchReviews from '../components/catalog/WatchReviews'

function OpinionsPage() {
  return (
    <main className="reviews-page">
      <a className="reviews-page__back" href="/catalogo">
        Volver al catálogo
      </a>
      <header className="reviews-page__intro">
        <p className="reviews-page__eyebrow">La comunidad</p>
        <h1>Opiniones</h1>
        <p>
          Pronto podrás compartir tu experiencia y descubrir lo que otros
          piensan de sus relojes.
        </p>
      </header>
      <WatchReviews />
    </main>
  )
}

export default OpinionsPage
