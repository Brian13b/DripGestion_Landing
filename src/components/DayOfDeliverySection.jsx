import { Recycle, CheckCircle2, Wallet, ListPlus } from 'lucide-react';
import { Reveal } from './Reveal';
import { PhoneShot, BrowserShot, Callout } from './Shot';

const STEPS = [
  {
    when: 'Antes de salir',
    title: 'Ruta armada',
    text: 'Elegís la ruta del día. Si hay un cliente que pidió de más, lo sumás a mano como visita excepcional y lo ordenás en la lista.',
    media: (
      <div className="relative">
        <BrowserShot id="rutaPrevia" alt="Vista previa de la ruta del día, con las paradas ordenables y el botón Confirmar e iniciar" />
        <Callout icon={ListPlus} label="Visita excepcional" className="-right-4 top-16 max-w-48" style={{ animationDelay: '300ms' }}>
          Sumás clientes y ordenás las paradas
        </Callout>
      </div>
    ),
  },
  {
    when: 'En la calle',
    title: 'Entrega y cobro en la misma pantalla',
    text: 'En cada parada cargás qué dejás, qué envases te llevás y cómo te pagan: efectivo, transferencia o a cuenta. El saldo se calcula solo.',
    media: (
      <div className="relative">
        <BrowserShot id="cobro" alt="Cobro de la parada con efectivo, transferencia o a cuenta, y el saldo calculado" />
        <Callout icon={Wallet} label="Saldo" tone="ok" className="-left-6 bottom-10 max-w-48" style={{ animationDelay: '300ms' }}>
          Se calcula solo al cobrar
        </Callout>
      </div>
    ),
  },
  {
    when: 'Al volver',
    title: 'Resumen del viaje',
    text: 'Ves lo recaudado, lo que quedó a cuenta, la mercadería entregada y el balance de envases. El administrador lo revisa en la auditoría de caja.',
    media: (
      <div className="relative mx-auto w-56 sm:w-64">
        <PhoneShot id="resumen" alt="Viaje finalizado: total recaudado, desglose de cobros y mercadería entregada" className="w-full" />
        <Callout icon={CheckCircle2} label="Todo registrado" tone="ok" className="-right-24 top-32" style={{ animationDelay: '300ms' }}>
          Recaudado: $6.400
        </Callout>
        <Callout icon={Recycle} label="Envases" className="-left-24 bottom-28 max-w-44" style={{ animationDelay: '450ms' }}>
          Balance de bidones y sifones
        </Callout>
      </div>
    ),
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

        <ol className="mt-14 space-y-20 sm:space-y-24">
          {STEPS.map((s, i) => (
            <li key={s.title} className="list-none grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <Reveal className={i % 2 === 1 ? 'md:order-2' : ''}>
                <span className="text-xs font-bold uppercase tracking-widest text-ember-deep">{s.when}</span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
                  <span className="mr-2 text-ember/40" aria-hidden="true">{i + 1}.</span>
                  {s.title}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-stone-deep">{s.text}</p>
              </Reveal>
              <Reveal delay={80} className={i % 2 === 1 ? 'md:order-1' : ''}>
                {s.media}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
