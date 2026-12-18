import { Wallet, Recycle, ShoppingBag } from 'lucide-react';
import { Reveal } from './Reveal';
import { PhoneShot, BrowserShot, Callout } from './Shot';
import { SHOTS } from '../config/shots';

const PUNTOS = [
  { icon: Wallet, text: 'Ven su saldo y sus últimos movimientos, sin llamarte.' },
  { icon: Recycle, text: 'Saben cuántos envases tienen prestados.' },
  { icon: ShoppingBag, text: 'Te hacen el pedido desde el portal o por WhatsApp.' },
];

export function ClientPortalSection() {
  const aviso = SHOTS.notificacion;
  return (
    <section id="portal" aria-labelledby="portal-title" className="py-24 sm:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto w-64 sm:w-72">
            <PhoneShot id="portal" alt="Portal del cliente: saldo a favor, envases prestados y botones para hacer un pedido" className="w-full" />
            <Callout icon={Recycle} label="Envases" className="-right-24 top-[52%] max-w-44" style={{ animationDelay: '300ms' }}>
              Cuántos tiene prestados
            </Callout>
            <Callout icon={ShoppingBag} label="Pedido" tone="ok" className="-left-24 bottom-24 max-w-44" style={{ animationDelay: '450ms' }}>
              Lo hace desde el celular
            </Callout>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-deep">Tus clientes también</p>
            <h2 id="portal-title" className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Cada cliente ve su cuenta y te pide desde el celular
            </h2>
            <p className="mt-4 text-lg text-stone-deep">
              Menos llamados para preguntar cuánto deben o cuántos bidones tienen. El portal lo contesta solo.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-4">
            {PUNTOS.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 50}>
                <li className="flex items-center gap-3.5 list-none">
                  <span className="h-10 w-10 shrink-0 rounded-xl bg-ember-tint text-ember-deep flex items-center justify-center">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-[17px] font-semibold">{text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {/* Programás el turno y al repartidor le llega el aviso */}
      <div className="max-w-6xl mx-auto px-6 mt-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest text-ember-deep">Y tu equipo</p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-balance">
            Programás el turno y al repartidor le llega el aviso
          </h3>
          <p className="mt-4 text-lg text-stone-deep">
            Cuando le asignás, cambiás o cancelás un turno, el repartidor recibe la notificación en su celular.
          </p>
          <div className="mt-8">
            <BrowserShot id="calendario" alt="Calendario semanal con las rutas y los turnos de cada repartidor" />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative mx-auto w-56 sm:w-64 pb-16">
            <PhoneShot id="calendarioCel" alt="Calendario del repartidor con los avisos de turnos activados" className="w-full" />
            <img
              src={aviso.src}
              width={aviso.w}
              height={aviso.h}
              alt="Notificación en el celular: Nuevos turnos asignados"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="absolute bottom-0 left-1/2 block h-auto w-[135%] -translate-x-1/2 select-none rounded-[30px] shadow-2xl shadow-ink/30"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
