import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappUrl, WA_MESSAGES } from '../config/site';

/** Botón fijo de contacto. Aparece con un fade corto y no tiene animación infinita. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(WA_MESSAGES.demo)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="pop-in fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-[#1FA855] text-white flex items-center justify-center shadow-xl shadow-ink/25 ring-4 ring-white/70 transition-transform duration-160 ease-out-strong hover:scale-105 active:scale-95"
      style={{ animationDelay: '900ms' }}
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
