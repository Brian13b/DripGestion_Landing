import {
  MapPin, Users, Tag, Recycle, HandCoins, ClipboardCheck, UserCog, Store,
} from 'lucide-react';
import { Reveal } from './Reveal';

// Todo lo de esta lista existe hoy en la app.
const FEATURES = [
  {
    icon: MapPin,
    title: 'Recorridos y entregas',
    text: 'Armás rutas fijas por día de la semana, ordenás las paradas y sumás visitas excepcionales cuando hace falta.',
    wide: true,
  },
  {
    icon: Recycle,
    title: 'Envases retornables',
    text: 'Cuánto dejaste, cuánto retiraste y cuánto debe cada cliente, con su valor de reposición.',
    wide: true,
    highlight: true,
  },
  { icon: Users, title: 'Clientes y cuenta corriente', text: 'Datos, dirección, teléfono y saldo de plata y de envases en una sola ficha.' },
  { icon: Tag, title: 'Catálogo y precios', text: 'Productos y presentaciones de cualquier rubro, con su precio y si son retornables o no.' },
  { icon: HandCoins, title: 'Cobros', text: 'Efectivo, transferencia o a cuenta. Cada cobro actualiza el saldo del cliente al instante.' },
  { icon: ClipboardCheck, title: 'Auditoría de caja', text: 'Qué entró y qué quedó a cuenta, por recorrido y por día, para cerrar sin discutir números.' },
  { icon: UserCog, title: 'Equipo con permisos', text: 'El repartidor ve su ruta; el administrador ve precios, equipo y toda la caja.' },
  { icon: Store, title: 'Portal para tus clientes', text: 'Cada cliente consulta su saldo y te pide por WhatsApp. Lleva tu logo y tus colores.' },
];

export function FeaturesSection() {
  return (
    <section id="que-incluye" aria-labelledby="incluye-title" className="py-24 sm:py-28 bg-white border-y border-sand-100">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl">
          <h2 id="incluye-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Qué incluye, sin vueltas
          </h2>
          <p className="mt-4 text-lg text-stone-deep">
            Lo que el sistema hace hoy, pensado para el reparto de agua, soda, bebidas y cualquier producto que se entregue y se cobre en la calle.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text, wide, highlight }, i) => (
            <Reveal key={title} delay={(i % 4) * 50} className={wide ? 'lg:col-span-2' : ''}>
              <article
                className={`h-full rounded-3xl p-7 border transition-[transform,box-shadow,border-color] duration-200 ease-out-strong hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5 ${
                  highlight
                    ? 'bg-ink text-white border-ink'
                    : 'bg-sand border-sand-200 hover:border-ember-soft'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${
                    highlight ? 'bg-white/10 text-ember-soft' : 'bg-white text-ember-deep border border-sand-200'
                  }`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${highlight ? 'text-white/75' : 'text-stone-deep'}`}>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
