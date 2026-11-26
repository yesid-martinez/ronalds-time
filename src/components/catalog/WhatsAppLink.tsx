import type { Watch } from '../../types/watch'

interface WhatsAppLinkProps {
  watch: Watch
}

const whatsappNumber = '573507288655'

function WhatsAppLink({ watch }: WhatsAppLinkProps) {
  const product = `${watch.brand} ${watch.name ?? ''}`.trim()
  const message = `Hola, estoy interesado en ${product}, referencia ${watch.reference}. ¿Me pueden dar más información?`
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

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
