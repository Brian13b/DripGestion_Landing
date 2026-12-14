import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappUrl, WA_MESSAGES } from '../config/site';

const LINKS = [
  { href: '#que-incluye', label: 'Qué incluye' },
  { href: '#un-dia', label: 'Un día de reparto' },
  { href: '#precios', label: 'Precios' },
  { href: '#faq', label: 'Preguntas' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4">
      <nav
        aria-label="Principal"
        className={`glass max-w-6xl mx-auto rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between transition-shadow duration-300 ${
          scrolled ? 'shadow-lg shadow-ink/10' : ''
        }`}
      >
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="DripGestión, ir al inicio">
          <img src="/DripGestion_icono_claro.svg" alt="" className="w-9 h-9" />
          <span className="font-extrabold text-lg tracking-tight">DripGestión</span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 text-sm font-semibold text-stone-deep">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3.5 py-2 rounded-xl whitespace-nowrap transition-colors duration-150 hover:text-ink hover:bg-white/70"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl(WA_MESSAGES.demo)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden sm:inline-flex min-h-11 px-5 text-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Pedir demo
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden h-11 w-11 rounded-xl flex items-center justify-center text-ink hover:bg-white/70 active:scale-95 transition-[transform,background-color] duration-150"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-movil"
          className="lg:hidden glass pop-in max-w-6xl mx-auto mt-2 rounded-2xl p-3 origin-top"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-xl font-semibold text-ink hover:bg-white/70"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsappUrl(WA_MESSAGES.demo)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full mt-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Pedir demo por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
