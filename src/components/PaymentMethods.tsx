interface PaymentMethod {
  name: string
  placeholder: string
  logoSrc?: string
}

const paymentMethods: PaymentMethod[] = [
  { name: 'Nequi', placeholder: 'N' },
  { name: 'Daviplata', placeholder: 'D' },
  { name: 'Bre-B', placeholder: 'B' },
  { name: 'Débito / crédito', placeholder: 'TC' },
  { name: 'Link de pago', placeholder: 'LP' },
]

function PaymentMethods({ className = '' }: { className?: string }) {
  return (
    <div
      className={`payment-methods ${className}`.trim()}
      role="group"
      aria-label="Medios de pago disponibles"
    >
      <span className="payment-methods__label">Pagos</span>
      <ul className="payment-methods__list">
        {paymentMethods.map((method) => (
          <li className="payment-methods__item" key={method.name}>
            <span className="payment-methods__logo-slot">
              {method.logoSrc ? (
                <img src={method.logoSrc} alt={method.name} />
              ) : (
                <span aria-hidden="true">{method.placeholder}</span>
              )}
            </span>
            <span className="payment-methods__name">{method.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PaymentMethods
