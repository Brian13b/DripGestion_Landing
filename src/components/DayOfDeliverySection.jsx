import { Reveal } from './Reveal';
import { PhoneShot, BrowserShot, CardShot } from './Shot';

const STEPS = [
  {
    when: 'Antes de salir',
    title: 'Ruta armada',
    text: 'Elegís la ruta del día. Si hay un cliente que pidió de más, lo sumás a mano como visita excepcional y lo ordenás en la lista.',
    media: { kind: 'card', id: 'rutaModal', alt: 'Vista previa de la ruta del día, con las paradas ordenables y el botón Confirmar e iniciar' },
  },
  {
    when: 'En la calle',
    title: 'Entrega y cobro en la misma pantalla',
    text: 'En cada parada cargás qué dejás, qué envases te llevás y cómo te pagan: efectivo, transferencia o a cuenta. El saldo se calcula solo.',
    media: { kind: 'phone', id: 'reparto', alt: 'Pantalla del repartidor con las secciones Carga y Entrega y Retiro de envases vacíos' },
  },
  {
    when: 'Al volver',
    title: 'Resumen del viaje',
    text: 'Ves lo recaudado, lo que quedó a cuenta, la mercadería entregada y el balance de envases. El administrador lo revisa en la auditoría de caja.',
    media: { kind: 'phone', id: 'resumen', alt: 'Viaje finalizado: total recaudado, desglose de cobros y mercadería entregada' },
  },
];

export function DayOfDeliverySection() {
  return (
    <section id="un-dia" aria-labelledby="dia-title" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl">
          <h2 id="dia-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Un día de reparto, de punta a punta
          </h2>
          <p className="mt-4 text-lg text-stone-deep">
            La pantalla del repartidor tiene botones grandes y pocos pasos, para usarla con una mano y entre parada y parada.
          </p>
        </Reveal>

        <ol className="mt-12 grid md:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 70} className="h-full">
              <li className="glass h-full rounded-3xl p-5 list-none flex flex-col">
                <div className="relative h-72 overflow-hidden rounded-2xl bg-sand-100/80 px-4 flex justify-center items-center data-[tall=true]:items-start data-[tall=true]:pt-5" data-tall={s.media.kind !== 'browser'}>
                  {s.media.kind === 'phone' ? (
                    <div className="w-44">
                      <PhoneShot id={s.media.id} alt={s.media.alt} className="w-44" />
                    </div>
                  ) : s.media.kind === 'card' ? (
                    <CardShot id={s.media.id} alt={s.media.alt} className="w-44" />
                  ) : (
                    <BrowserShot id={s.media.id} alt={s.media.alt} className="w-full" />
                  )}
                  {s.media.kind !== 'browser' && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-sand-100 to-transparent" />
                  )}
                </div>
                <div className="px-2 pt-6 pb-2 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-ember-deep">{s.when}</span>
                  <h3 className="mt-3 text-xl font-bold tracking-tight">
                    <span className="mr-2 text-ember/40" aria-hidden="true">{i + 1}.</span>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-stone-deep">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
