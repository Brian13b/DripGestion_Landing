import { ArrowRight, ExternalLink } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SIGNATURE, whatsappUrl, WA_MESSAGES } from '../config/site';

export function FooterSection() {
  return (
    <footer className="bg-ink text-white relative overflow-hidden" aria-labelledby="cta-title">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,rgb(232_106_31/0.28),transparent_70%)]"
      />
      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-10">
        <Reveal>
          <div className="glass-dark rounded-3xl px-8 py-14 sm:px-16 text-center">
            <h2 id="cta-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Contanos cómo repartís y te lo mostramos
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
              Escribinos por WhatsApp. Vemos tu caso y armamos la demo con productos y precios como los tuyos.
            </p>
            <a
              href={whatsappUrl(WA_MESSAGES.demo)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light min-h-14 px-8 text-base mt-9 group"
            >
              <WhatsAppIcon className="w-5 h-5 text-emerald-700" />
              Pedir una demo por WhatsApp
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/60">
          <nav aria-label="Pie de página" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
            <a href="#que-incluye" className="hover:text-white transition-colors">Qué incluye</a>
            <a href="#precios" className="hover:text-white transition-colors">Precios</a>
            <a href="#faq" className="hover:text-white transition-colors">Preguntas</a>
          </nav>

          <p>© {new Date().getFullYear()} DripGestión</p>

          <a
            href={SIGNATURE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            Desarrollado por <span className="font-bold text-ember-soft">{SIGNATURE.name}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
