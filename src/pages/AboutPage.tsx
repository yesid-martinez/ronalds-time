import wordmark from '../assets/wordmark.webp'
import SocialLinks from '../components/SocialLinks'
import { getWhatsAppHref } from '../components/catalog/whatsapp'

const photoPath = '../assets/relojeria-bogota.webp'
const photos = import.meta.glob<string>('../assets/relojeria-bogota.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const photo = photos[photoPath]

export default function AboutPage() {
  return (
    <main className="editorial about">
      <div className="about-intro">
        <div>
          <p className="eyebrow">Bogotá, Colombia</p>
          <h1>Somos Ronald’s Time</h1>
          <p className="lead">
            Desde 2025 nos especializamos en relojes originales e importados de
            Invicta y TechnoMarine.
          </p>
          <p>
            Hemos gestionado más de 100 referencias. Te atendemos directamente
            desde Bogotá y enviamos a toda Colombia.
          </p>
        </div>
        <div className="about-photo">
          {photo ? (
            <img src={photo} alt="Ronald’s Time en Bogotá" />
          ) : (
            <img className="about-wordmark" src={wordmark} alt="" />
          )}
        </div>
      </div>
      <h2>Una referencia para cada muñeca</h2>
      <p>
        ¿Buscas tu primer automático o un regalo? Cuéntanos qué te gusta y
        cuánto quieres invertir. Te ayudamos a comparar el tamaño de la caja,
        los materiales y las funciones de los modelos que te interesan.
      </p>
      <h2 id="canales-oficiales" tabIndex={-1}>Canales oficiales</h2>
      <p>
        Para recibir asesoría o coordinar un envío, escríbenos por WhatsApp.
        Compartimos novedades en nuestras redes y mostramos los relojes en vivo
        por TikTok.
      </p>
      <a className="button" href={getWhatsAppHref()}>
        WhatsApp · +57 350 728 8655
      </a>
      <SocialLinks />
    </main>
  )
}
