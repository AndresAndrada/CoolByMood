/**
 * Delivery + WhatsApp closure block. Presentation-only: no data fetching,
 * no phone number or address is invented here.
 */
const points = [
  {
    title: "Envíos a domicilio",
    body: "Entregamos en Córdoba, en la dirección que nos indiques al coordinar el pedido.",
  },
  {
    title: "Sin retiro en local",
    body: "Por ahora trabajamos solo con envío a domicilio: no hay retiro en el local.",
  },
  {
    title: "Cierre por WhatsApp",
    body: "El pedido se termina de cerrar por WhatsApp, donde ajustamos el detalle de la personalización.",
  },
  {
    title: "Pago por alias",
    body: "El pago se realiza por alias, que te compartimos en la misma conversación.",
  },
] as const;

export function DeliveryWhatsapp() {
  return (
    <section
      aria-labelledby="entrega"
      className="border-2 border-ink bg-ink p-6 text-paper sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-sun">
        Entrega y cierre
      </p>
      <h2
        id="entrega"
        className="mt-3 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl"
      >
        Envíos a domicilio en Córdoba
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-paper/80">
        Coordinamos todo por WhatsApp y cerramos el pedido ahí mismo. No hay
        retiro en local: siempre te lo llevamos a domicilio.
      </p>

      <dl className="mt-6 grid gap-px overflow-hidden border border-paper/20 sm:grid-cols-2">
        {points.map((point) => (
          <div key={point.title} className="bg-ink p-4">
            <dt className="font-display text-base font-semibold text-paper">
              {point.title}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-paper/75">
              {point.body}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
