import SocialLinks from '../components/SocialLinks'
import './AboutPage.css'

interface DeliveryStory {
  kind: 'image' | 'video'
  src: string
  alt: string
  poster?: string
}

const deliveryStories: DeliveryStory[] = []

function DeliveryMediaGallery() {
  if (deliveryStories.length === 0) return null

  return (
    <div className="about-page__media">
      {deliveryStories.map((story) => (
        <figure key={story.src}>
          {story.kind === 'video' ? (
            <video
              controls
              playsInline
              preload="none"
              poster={story.poster}
              aria-label={story.alt}
            >
              <source src={story.src} />
            </video>
          ) : (
            <img src={story.src} alt={story.alt} loading="lazy" />
          )}
          {story.kind === 'image' && <figcaption>{story.alt}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-page__intro" aria-labelledby="about-title">
        <h1 id="about-title">Quiénes somos</h1>
        <p>
          Ronald’s Time es una relojería en Bogotá enfocada en relojes Invicta y
          TechnoMarine. Desde 2025, asesoramos a quienes buscan una pieza para
          uso diario o para regalar.
        </p>
        <p>
          Hemos gestionado más de 100 referencias y compartimos novedades en
          nuestros canales oficiales.
        </p>
        <SocialLinks className="social-links--light" />
      </section>

      <div className="about-page__facts">
        <p>Atención directa desde Bogotá</p>
        <p>Envíos a toda Colombia</p>
      </div>
      <DeliveryMediaGallery />
    </main>
  )
}

export default AboutPage
