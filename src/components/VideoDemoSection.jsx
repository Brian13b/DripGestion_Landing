import { Play } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import { DEMO_VIDEO_ID, whatsappUrl, WA_MESSAGES } from '../config/site';

export function VideoDemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="py-24 sm:py-28 bg-ink text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(232_106_31/0.22),transparent_70%)]"
      />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <h2 id="demo-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Mirala funcionando
          </h2>
          <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
            Un repartidor cargando una entrega, cobrando y cerrando el viaje, en el celular.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 aspect-video rounded-3xl overflow-hidden ring-1 ring-white/15 bg-ink-soft">
            {DEMO_VIDEO_ID ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}`}
                title="DripGestión funcionando en el celular"
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-5 p-8">
                <span className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center" aria-hidden="true">
                  <Play size={26} className="ml-1 text-ember-soft" />
                </span>
                <p className="text-white/80 max-w-sm">
                  Estamos grabando el video con la app en un celular real. Mientras tanto, te la mostramos en vivo.
                </p>
                <a
                  href={whatsappUrl(WA_MESSAGES.demo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Pedir demo en vivo
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
