interface WatchReviewsProps {
  subject?: string
}

function WatchReviews({ subject }: WatchReviewsProps) {
  const heading = subject ? `Opiniones de ${subject}` : 'Comparte tu experiencia'

  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <div className="reviews-section__summary">
        <p className="reviews-section__eyebrow">Próximamente</p>
        <h2 id="reviews-title">{heading}</h2>
        <p className="reviews-section__empty">
          {subject
            ? `Todavía no hay opiniones publicadas sobre ${subject}.`
            : 'Aún no hay opiniones publicadas.'}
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
            <div className="reviews-section__stars">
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
          <label className="reviews-section__field" htmlFor="review-comment">
            Tu comentario
            <textarea
              id="review-comment"
              rows={4}
              placeholder="El espacio para tu opinión estará disponible pronto."
              disabled
            />
          </label>
          <button className="reviews-section__submit" type="button" disabled>
            Próximamente
          </button>
        </fieldset>
        <p className="reviews-section__notice">
          Estamos preparando este espacio. Aún no se reciben ni publican
          opiniones.
        </p>
      </form>
    </section>
  )
}

export default WatchReviews
