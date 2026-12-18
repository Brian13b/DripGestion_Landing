import { useState } from 'react';
import { CalendarClock, Route } from 'lucide-react';
import { Reveal } from './Reveal';
import { DEMO_VIDEO_ID } from '../config/site';

// Clips grabados en el panel de la app (datos personales ocultados).
const CLIPS = [
  {
    id: 'reparto',
    label: 'Iniciar el reparto',
    icon: Route,
    src: '/videos/reparto-ruta.mp4',
    poster: '/videos/reparto-ruta.webp',
    title: 'Se confirma la ruta del día y, en cada parada, se carga la entrega y el cobro.',
  },
  {
    id: 'turnos',
    label: 'Programar turnos',
    icon: CalendarClock,
    src: '/videos/turnos-programar.mp4',
    poster: '/videos/turnos-programar.webp',
    title: 'Se repite una ruta durante meses, con sus repartidores, en un solo paso.',
  },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function VideoDemoSection() {
  const [active, setActive] = useState(CLIPS[0].id);
  const clip = CLIPS.find((c) => c.id === active);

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
            Así se arma la ruta del día y así se programan los turnos, en el panel de administración.
          </p>
        </Reveal>

        <Reveal delay={80}>
          {DEMO_VIDEO_ID ? (
            <div className="mt-10 aspect-video rounded-3xl overflow-hidden ring-1 ring-white/15 bg-ink-soft">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}`}
                title="DripGestión funcionando en el celular"
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <>
              <div role="tablist" aria-label="Elegí qué ver" className="mt-10 inline-flex rounded-2xl bg-white/10 p-1 ring-1 ring-white/10">
                {CLIPS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`tab-${id}`}
                    aria-selected={active === id}
                    aria-controls="demo-panel"
                    onClick={() => setActive(id)}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-4 text-sm font-bold transition-[background-color,color] duration-200 ${
                      active === id ? 'bg-white text-ink' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>

              <div
                id="demo-panel"
                role="tabpanel"
                aria-labelledby={`tab-${clip.id}`}
                className="mt-6 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/40 ring-1 ring-white/15"
              >
                <div className="flex items-center gap-1.5 border-b border-sand-100 bg-sand-100 px-4 py-2.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-sand-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sand-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sand-200" />
                </div>
                <video
                  key={clip.id}
                  className="block aspect-[1280/610] w-full bg-ink-soft"
                  src={clip.src}
                  poster={clip.poster}
                  width={1280}
                  height={610}
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  autoPlay={!prefersReducedMotion()}
                  aria-label={clip.label}
                />
              </div>
              <p className="mt-4 text-[15px] text-white/70">{clip.title}</p>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
