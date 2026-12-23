import { getWhatsAppHref } from '../components/catalog/whatsapp'
import PaymentMethods from '../components/PaymentMethods'

function Contact({ topic }: { topic: string }) {
  return (
    <a
      className="button"
      href={getWhatsAppHref('Hola, quisiera consultar sobre ' + topic + '.')}
      target="_blank"
      rel="noopener noreferrer"
    >
      Escribir por WhatsApp
    </a>
  )
}

export function WarrantyPage() {
  return (
    <main className="editorial">
      <p className="eyebrow">Servicio posventa</p>
      <h1>Garantía de tu reloj</h1>
      <p className="lead">
        Todas las compras en Ronald’s Time incluyen un año de garantía por
        fallas de maquinaria.
      </p>
      <h2>Si detectas una falla</h2>
      <p>
        Escríbenos de inmediato. Evita abrir el reloj para que podamos revisar
        la causa. Para ayudarnos a identificar tu caso, puedes indicar la
        referencia, la fecha de compra y qué sucede con el reloj.
      </p>
      <Contact topic="una solicitud de garantía para mi reloj" />
      <h2>Qué queda fuera de la cobertura</h2>
      <p>
        La garantía ofrecida excluye el mal uso, la exposición al agua por
        encima de la resistencia indicada, el incumplimiento de las
        recomendaciones de uso y los relojes que hayan sido abiertos.
      </p>
      <a href="/resistencia-al-agua">Consulta la guía de resistencia al agua</a>
      <h2>Revisión y envío</h2>
      <p>
        Antes de enviar el reloj, consulta cómo entregarlo, los costos de
        transporte y el plazo de revisión. Pregunta por las soluciones para tu
        caso y, si el reloj usa batería, por la cobertura de la pila.
      </p>
      <a href="/quienes-somos#canales-oficiales">
        Canales oficiales de atención
      </a>
    </main>
  )
}

const groups = [
  {
    id: 'pago',
    title: 'Compra y pago',
    questions: [
      [
        '¿Cómo compro un reloj?',
        <>
          Elige una referencia en el <a href="/catalogo">catálogo</a> y abre su
          enlace de WhatsApp. Acuerda el costo de envío, el total y la
          forma de pago con Ronald’s Time antes de pagar.
        </>,
      ],
      [
        '¿Qué medios de pago aceptan?',
        <>
          <PaymentMethods />. La compra se coordina directamente por WhatsApp.
        </>,
      ],
      [
        '¿Puedo pagar contra entrega o en cuotas?',
        'Consulta antes de comprar si estas opciones están disponibles para tu destino y medio de pago.',
      ],
      [
        '¿Cómo consulto la facturación?',
        'Indícanos qué documento necesitas antes de confirmar el pedido para revisar tu caso.',
      ],
    ],
  },
  {
    id: 'envios',
    title: 'Envíos y recepción',
    questions: [
      [
        '¿Cuánto cuesta el envío y cuándo despachan?',
        'Enviamos desde Bogotá a toda Colombia. Consulta el costo para tu ciudad. Para relojes disponibles, una vez confirmado el pago, despachamos ese día o el siguiente día hábil según la hora. Los pagos de fin de semana se despachan el siguiente día hábil. La entrega depende del destino y la transportadora.',
      ],
      [
        '¿Cómo hago seguimiento? ¿El envío tiene seguro?',
        'Escríbenos con la referencia de tu compra para consultar la transportadora, la guía de seguimiento y las condiciones de seguro de tu envío.',
      ],
      [
        '¿Qué reviso al recibir el paquete?',
        'Revisa el estado del paquete, la referencia y los accesorios acordados. Si encuentras alguna diferencia, contáctanos para revisar lo ocurrido.',
      ],
    ],
  },
  {
    id: 'cuidado',
    title: 'Elección y cuidado',
    questions: [
      [
        '¿Los relojes son originales?',
        'Vendemos relojes originales e importados de Invicta y TechnoMarine. Compara la referencia y las fotos con la ficha del fabricante cuando esté enlazada.',
      ],
      [
        '¿Cómo elijo la talla o ajusto el pulso?',
        'El diámetro corresponde a la caja. Para consultar el ajuste del pulso, comparte la medida de tu muñeca en centímetros y la referencia del reloj.',
      ],
      [
        '¿Qué incluye si es para regalo?',
        'Todos nuestros relojes vienen con su caja.',
      ],
      [
        '¿Puedo nadar con mi reloj?',
        <>
          Comprueba la indicación del fabricante para tu modelo y consulta la{' '}
          <a href="/resistencia-al-agua">guía de resistencia al agua</a>.
        </>,
      ],
      [
        '¿Cómo solicito mantenimiento o garantía?',
        <>
          Evita abrir el reloj. Consulta por el mantenimiento de tu referencia o
          revisa el <a href="/garantia">procedimiento de garantía</a>.
        </>,
      ],
    ],
  },
] as const

export function HelpPage() {
  return (
    <main className="editorial">
      <p className="eyebrow">Atención al cliente</p>
      <h1>Preguntas frecuentes</h1>
      {groups.map((group) => (
        <section key={group.title} id={group.id}>
          <h2>{group.title}</h2>
          {group.questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
              {typeof answer === 'string' && (
                <a
                  href={getWhatsAppHref('Hola, ' + question)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar por WhatsApp ↗
                </a>
              )}
            </details>
          ))}
        </section>
      ))}
      <h2>¿Tienes otra pregunta?</h2>
      <Contact topic="la compra de un reloj" />
    </main>
  )
}
