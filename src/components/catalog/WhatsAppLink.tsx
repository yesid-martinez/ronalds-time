import { WhatsAppIcon } from '../WhatsAppIcon'
import { availability } from './availability'
import type { Watch } from '../../types/watch'
import { getWhatsAppHref } from './whatsapp'

interface WhatsAppLinkProps {
  watch: Watch
}

function WhatsAppLink({ watch }: WhatsAppLinkProps) {
  const product = `${watch.brand} ${watch.name}`.trim()
  const status = availability[watch.availability]
  const message = `Hola, estoy interesado en ${product}, referencia ${watch.reference}. ${status.question}${watch.price ? '' : ' ¿Cuál es el precio?'}`
  const href = getWhatsAppHref(message)

  return (
    <a
      className="whatsapp-cta button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${status.action}: ${product}, referencia ${watch.reference}`}
    >
      <WhatsAppIcon /> {status.action}
    </a>
  )
}

export default WhatsAppLink
