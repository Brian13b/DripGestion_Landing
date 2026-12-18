import { ClipboardCheck, Boxes, CalendarDays, AlertTriangle, BookOpen } from 'lucide-react';
import { Reveal } from './Reveal';
import { BrowserShot, Callout } from './Shot';

const PUNTOS = [
  {
    icon: ClipboardCheck,
    title: 'La caja, sin llamar al repartidor',
    text: 'Lo cobrado en efectivo, por transferencia y lo que quedó a cuenta, por día y por recorrido.',
  },
  {
    icon: Boxes,
    title: 'Stock en depósito y en cada camión',
    text: 'Cuánto hay y quién lo lleva, con aviso cuando un producto baja del mínimo.',
  },
  {
    icon: CalendarDays,
    title: 'Qué ruta sale, cuándo y con quién',
    text: 'Programás los turnos del equipo en un calendario y cada repartidor ve el suyo.',
  },
];

export function OwnerSection() {
  return (
    <section id="para-el-dueno" aria-labelledby="dueno-title" className="py-24 sm:py-28 bg-white border-y border-sand-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-14 items-center">
        <div>
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-deep">Para el dueño</p>
            <h2 id="dueno-title" className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Mirás la caja y el stock desde donde estés
            </h2>
            <p className="mt-4 text-lg text-stone-deep">
              Mientras los repartidores están en la calle, vos ves lo que entra, lo que queda a cuenta y lo que falta cargar.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-6">
            {PUNTOS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 60}>
                <li className="flex gap-4 list-none">
                  <span className="h-11 w-11 shrink-0 rounded-xl bg-sand border border-sand-200 text-ember-deep flex items-center justify-center">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-stone-deep">{text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={80}>
          <div className="relative pb-16 sm:pb-24">
            <BrowserShot id="auditoria" alt="Auditoría de caja: total del mes en efectivo, transferencia y fiado" className="w-[92%]" />
            <div className="absolute bottom-0 right-0 w-[72%]">
              <BrowserShot id="stock" alt="Stock en depósito y en camiones, con alerta de producto bajo el mínimo" />
            </div>
            <Callout icon={BookOpen} label="A cuenta" className="-left-6 top-20 max-w-44" style={{ animationDelay: '300ms' }}>
              Lo que quedó fiado, por día
            </Callout>
            <Callout icon={AlertTriangle} label="Stock bajo" className="right-2 bottom-[58%] max-w-44" style={{ animationDelay: '450ms' }}>
              Aviso bajo el mínimo
            </Callout>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
