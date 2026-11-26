const whatsappNumber = '573507288655'

export function getWhatsAppHref(message?: string) {
  const baseUrl = `https://wa.me/${whatsappNumber}`

  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl
}
