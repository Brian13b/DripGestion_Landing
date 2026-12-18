import { SHOTS } from '../config/shots';

/**
 * Capturas reales de la app (con los datos personales ya ocultados), siempre completas y
 * dentro de un mockup: marco de celular (igual al del hero) o ventana de navegador.
 * No se recortan ni se pueden ampliar.
 */

/** Marco de celular igual al del hero. `className` define el ancho (ej. "w-64"). */
export function PhoneShot({ id, alt, className = 'w-64', priority = false }) {
  const shot = SHOTS[id];
  return (
    <div className={`relative mx-auto rounded-[2.4rem] bg-ink p-2 shadow-2xl shadow-ink/30 ring-1 ring-white/10 ${className}`}>
      <div className="overflow-hidden rounded-[1.9rem] bg-sand">
        <img
          src={shot.src}
          width={shot.w}
          height={shot.h}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          draggable="false"
          className="block h-auto w-full select-none"
        />
      </div>
    </div>
  );
}

/** Ventana de navegador para pantallas de escritorio. */
export function BrowserShot({ id, alt, className = '' }) {
  const shot = SHOTS[id];
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-xl shadow-ink/15 ring-1 ring-ink/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-sand-100 bg-sand-100 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-sand-200" />
        <span className="h-2 w-2 rounded-full bg-sand-200" />
        <span className="h-2 w-2 rounded-full bg-sand-200" />
      </div>
      <img
        src={shot.src}
        width={shot.w}
        height={shot.h}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable="false"
        className="block h-auto w-full select-none"
      />
    </div>
  );
}

/** Tarjeta flotante que resalta un dato de la captura, como las del hero. Solo en pantallas anchas. */
export function Callout({ icon: Icon, label, children, tone = 'ember', className = '', style }) {
  const color = tone === 'ok' ? 'text-emerald-800' : 'text-ember-dark';
  return (
    <div className={`glass pop-in pointer-events-none hidden sm:block absolute rounded-2xl px-4 py-3 ${className}`} style={style}>
      <p className={`flex items-center gap-1.5 text-[11px] font-bold ${color}`}>
        {Icon && <Icon size={13} aria-hidden="true" />} {label}
      </p>
      <p className="text-sm font-extrabold leading-snug">{children}</p>
    </div>
  );
}
