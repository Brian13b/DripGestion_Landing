import { ArrowRight, CheckCircle2, Recycle } from 'lucide-react';
import { PhoneShot } from './Shot';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappUrl, WA_MESSAGES } from '../config/site';

const RUBROS = [
  'Agua en bidones',
  'Soda y sifones',
  'Gaseosas y cervezas',
  'Cajones y packs',
  'Hielo',
  'Insumos',
];

const delay = (ms) => ({ animationDelay: `${ms}ms` });

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-40"
    >
      {/* Luz cálida de fondo (decorativa, sin animación) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_30%,rgb(232_106_31/0.16),transparent_70%),radial-gradient(40%_40%_at_10%_80%,rgb(245_164_116/0.18),transparent_70%)]"
      />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div className="text-center lg:text-left">
          <p className="rise inline-flex items-center gap-2 text-sm font-bold text-ember-deep bg-ember-tint rounded-full px-3.5 py-1.5 mb-6" style={delay(0)}>
            <Recycle size={15} aria-hidden="true" />
            Hecho para repartos con envases retornables
          </p>

          <h1
            id="hero-title"
            className="rise text-[2.5rem] sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight text-balance"
            style={delay(60)}
          >
            Tu reparto, de la ruta a la caja,{' '}
            <span className="text-ember-deep">sin papeles sueltos.</span>
          </h1>

          <p className="rise mt-6 text-lg text-stone-deep leading-relaxed max-w-xl mx-auto lg:mx-0" style={delay(120)}>
            Recorridos, clientes, precios, envases y cobros en un solo lugar. Los repartidores lo usan desde
            el celular; vos ves la caja y los envases en la calle desde donde estés.
          </p>

          <div className="rise mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start" style={delay(180)}>
            <a
              href={whatsappUrl(WA_MESSAGES.demo)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary min-h-14 px-7 text-base"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Pedir una demo
            </a>
            <a href="#que-incluye" className="btn btn-ghost min-h-14 px-7 text-base group">
              Ver qué incluye
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm font-semibold text-stone-deep" style={delay(240)}>
            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-ember-deep" aria-hidden="true" />Se usa desde el celular</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-ember-deep" aria-hidden="true" />No pasa por ninguna tienda de apps</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-ember-deep" aria-hidden="true" />Armamos la demo con tus productos</li>
          </ul>
        </div>

        <div className="rise relative flex justify-center" style={delay(150)}>
          <div className="relative">
            <PhoneShot
              id="reparto"
              alt="Pantalla del repartidor en DripGestión: recorrido en curso, con el saldo y los envases prestados del cliente"
              className="w-64 sm:w-72"
              zoom={false}
              priority
            />
            <div className="glass pop-in hidden sm:block absolute -left-16 top-[56%] rounded-2xl px-4 py-3 max-w-48" style={delay(550)}>
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-ember-dark">
                <Recycle size={13} aria-hidden="true" /> Saldo de envases
              </p>
              <p className="text-sm font-extrabold leading-snug">Tiene 2 bidones de 20L prestados</p>
            </div>
            <div className="glass pop-in hidden sm:block absolute -right-14 top-24 rounded-2xl px-4 py-3" style={delay(700)}>
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                <CheckCircle2 size={14} aria-hidden="true" /> Cobro registrado
              </p>
              <p className="text-sm font-extrabold">Efectivo · $50.000</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-stone mb-4">Para repartir</p>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {RUBROS.map((r) => (
            <li key={r} className="rounded-full bg-white/70 border border-sand-200 px-4 py-2 text-sm font-semibold text-ink">
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
