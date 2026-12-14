import { Check, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import { PLANS, PRICING_NOTE, formatARS, whatsappUrl, WA_MESSAGES } from '../config/site';

export function PricingSection() {
  return (
    <section id="precios" aria-labelledby="precios-title" className="py-24 sm:py-28 bg-white border-y border-sand-100">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl">
          <h2 id="precios-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Planes según cuántos repartidores tenés
          </h2>
          <p className="mt-4 text-lg text-stone-deep">
            Pagás por mes y el precio sube con el tamaño del equipo, no por cantidad de clientes ni de entregas.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 60} className="h-full">
              <article
                className={`h-full rounded-3xl p-8 flex flex-col border ${
                  plan.highlighted
                    ? 'bg-ink text-white border-ink shadow-2xl shadow-ink/20 md:-translate-y-2'
                    : 'bg-sand border-sand-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="text-[11px] font-bold uppercase tracking-wider whitespace-nowrap rounded-full bg-ember-deep px-3 py-1 text-white">
                      Más elegido
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm ${plan.highlighted ? 'text-white/70' : 'text-stone-deep'}`}>{plan.forWho}</p>

                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-black tracking-tight tabular-nums">{formatARS(plan.price)}</span>
                  <span className={`text-sm font-semibold ${plan.highlighted ? 'text-white/60' : 'text-stone'}`}>por mes</span>
                </p>

                <ul className="mt-7 space-y-3 text-[15px] flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check size={18} className={`mt-0.5 shrink-0 ${plan.highlighted ? 'text-ember-soft' : 'text-ember-deep'}`} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappUrl(WA_MESSAGES.plan(plan.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn mt-8 ${plan.highlighted ? 'btn-primary' : 'btn-dark'}`}
                >
                  Consultar este plan
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-5 rounded-3xl border border-sand-200 bg-sand p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-lg font-bold">¿Operación más grande?</h3>
              <p className="mt-1 text-stone-deep max-w-xl">
                Si tenés varios depósitos o necesitás algo puntual, lo hablamos y armamos una propuesta a medida.
              </p>
            </div>
            <a
              href={whatsappUrl(WA_MESSAGES.custom)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost shrink-0 group"
            >
              <WhatsAppIcon className="w-5 h-5 text-emerald-700" />
              Hablar de un plan a medida
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <p className="mt-6 text-sm text-stone">{PRICING_NOTE}</p>
      </div>
    </section>
  );
}
