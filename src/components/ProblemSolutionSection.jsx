import { Reveal } from './Reveal';

const ROWS = [
  {
    antes: 'Las entregas se anotan en un cuaderno que a la noche hay que pasar en limpio.',
    ahora: 'El repartidor carga la entrega en el momento, en el celular.',
  },
  {
    antes: 'Nadie sabe bien cuántos bidones, cajones o sifones tiene cada cliente.',
    ahora: 'Cada cliente tiene su saldo de envases y se actualiza con cada visita.',
  },
  {
    antes: 'El cobro se mezcla: efectivo, transferencia y lo que quedó a cuenta.',
    ahora: 'Cada cobro queda registrado con su método y el saldo se recalcula solo.',
  },
  {
    antes: 'Al cerrar el día, la caja no cierra y no se sabe en qué parada se perdió.',
    ahora: 'El cierre muestra cuánto rinde cada recorrido, parada por parada.',
  },
];

export function ProblemSolutionSection() {
  return (
    <section aria-labelledby="antes-ahora" className="py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="max-w-2xl">
          <h2 id="antes-ahora" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Lo que pasa hoy en la mayoría de los repartos
          </h2>
          <p className="mt-4 text-lg text-stone-deep">
            No es falta de ganas: es que el reparto junta plata, mercadería y envases que vuelven, y el papel no da abasto.
          </p>
        </Reveal>

        <div className="mt-12 rounded-3xl border border-sand-200 bg-white overflow-hidden">
          <div className="hidden md:grid grid-cols-2 text-xs font-bold uppercase tracking-widest">
            <div className="px-8 py-4 bg-sand-100 text-stone-deep">Hoy</div>
            <div className="px-8 py-4 bg-ember-tint text-ember-dark">Con DripGestión</div>
          </div>
          {ROWS.map((row, i) => (
            <Reveal key={row.antes} delay={i * 50}>
              <div className="grid md:grid-cols-2 border-t border-sand-100">
                <p className="px-6 md:px-8 py-6 text-stone-deep md:border-r border-sand-100">
                  <span className="md:hidden block text-xs font-bold uppercase tracking-widest text-stone mb-1">Hoy</span>
                  {row.antes}
                </p>
                <p className="px-6 md:px-8 py-6 font-semibold bg-ember-tint/40">
                  <span className="md:hidden block text-xs font-bold uppercase tracking-widest text-ember-dark mb-1">Con DripGestión</span>
                  {row.ahora}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
