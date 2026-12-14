import { Reveal } from './Reveal';

const STEPS = [
  {
    when: 'Antes de salir',
    title: 'Ruta armada',
    text: 'Elegís la ruta del día. Si hay un cliente que pidió de más, lo sumás a mano como visita excepcional y lo ordenás en la lista.',
  },
  {
    when: 'En la calle',
    title: 'Entrega y cobro en la misma pantalla',
    text: 'En cada parada cargás qué dejás, qué envases te llevás y cómo te pagan: efectivo, transferencia o a cuenta. El saldo se calcula solo.',
  },
  {
    when: 'Al volver',
    title: 'Resumen del viaje',
    text: 'Ves lo recaudado, lo que quedó a cuenta, la mercadería entregada y el balance de envases. El administrador lo revisa en la auditoría de caja.',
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
              <li className="glass h-full rounded-3xl p-7 list-none flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest text-ember-deep">{s.when}</span>
                <span className="mt-3 text-5xl font-black text-ember/30 leading-none" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-deep">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
