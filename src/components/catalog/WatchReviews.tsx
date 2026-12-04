interface WatchReviewsProps {
  subject?: string
}

function WatchReviews({ subject }: WatchReviewsProps) {
  const heading = subject
    ? `Opiniones de ${subject}`
    : 'Comparte tu experiencia'

  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <div className="reviews-section__summary">
        <p className="reviews-section__eyebrow">Próximamente</p>
        <h2 id="reviews-title">{heading}</h2>
        <p className="reviews-section__empty">
          {subject
            ? `Aún no hay opiniones publicadas sobre ${subject} en este sitio.`
            : 'Aún no hay opiniones publicadas en este sitio.'}
        </p>
        <p className="reviews-section__rating">
          <span aria-hidden="true">☆☆☆☆☆</span>
          <span>Sin calificaciones todavía</span>
        </p>
      </div>
      <form className="reviews-section__form">
        <fieldset disabled>
          <legend>Deja tu opinión</legend>
          <div className="reviews-section__field">
            <span>Calificación</span>
            <div className="reviews-section__stars" role="group" aria-label="Calificación">
              {Array.from({ length: 5 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`${index + 1} ${index === 0 ? 'estrella' : 'estrellas'}`}
                  disabled
                >
                  ☆
                </button>
              ))}
            </div>
          </div>
          <label className="reviews-section__field">
            Tu opinión
            <textarea placeholder="Podrás compartir tu opinión próximamente." />
          </label>
          <button className="reviews-section__submit" type="submit" disabled>
            Próximamente
          </button>
        </fieldset>
        <p className="reviews-section__notice">
          Aún no recibimos ni publicamos opiniones en este espacio.
        </p>
      </form>
    </section>
  )
}

export default WatchReviews
