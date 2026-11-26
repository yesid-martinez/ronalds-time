import type { Watch } from '../../types/watch'
import { getWhatsAppHref } from './whatsapp'

interface WhatsAppLinkProps {
  watch: Watch
}

function WhatsAppLink({ watch }: WhatsAppLinkProps) {
  const product = `${watch.brand} ${watch.name ?? ''}`.trim()
  const message = `Hola, estoy interesado en ${product}, referencia ${watch.reference}. ¿Me pueden dar más información?`
  const href = getWhatsAppHref(message)

  return (
    <a
      className="whatsapp-cta"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Consultar por WhatsApp: ${product}, referencia ${watch.reference}`}
    >
      Consultar por WhatsApp
    </a>
  )
}

export default WhatsAppLink
