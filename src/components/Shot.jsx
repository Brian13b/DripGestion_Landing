import { useRef } from 'react';
import { X } from 'lucide-react';
import { SHOTS } from '../config/shots';

/**
 * Capturas reales de la app (con los datos personales ya ocultados).
 * - PhoneShot: dentro del mismo marco de celular del hero.
 * - BrowserShot: dentro de una ventana de navegador, para las pantallas de escritorio.
 * - Zoomable: al tocar, la captura completa se abre en un diálogo nativo.
 */

export function Zoomable({ shot, alt, className = '', children }) {
  const ref = useRef(null);
  const abrir = () => ref.current?.showModal();
  const cerrarAlTocarFondo = (e) => {
    if (e.target === ref.current) ref.current.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        aria-label={`Ampliar captura: ${alt}`}
        className={`block w-full cursor-zoom-in text-left ${className}`}
      >
        {children}
      </button>
      <dialog
        ref={ref}
        onClick={cerrarAlTocarFondo}
        aria-label={alt}
        className="m-auto max-h-[92vh] max-w-[92vw] overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        <form method="dialog" className="absolute -top-3 -right-3 z-10">
          <button
            type="submit"
            aria-label="Cerrar"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-lg"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </form>
        <img
          src={shot.src}
          width={shot.w}
          height={shot.h}
          alt={alt}
          loading="lazy"
          className="block max-h-[92vh] max-w-[92vw] w-auto h-auto rounded-2xl object-contain shadow-2xl"
        />
      </dialog>
    </>
  );
}

/** Marco de celular igual al del hero. `className` define el ancho (ej. "w-64"). */
export function PhoneShot({ id, alt, className = 'w-64', zoom = true, priority = false, full }) {
  const shot = SHOTS[id];
  const img = (
    <img
      src={shot.src}
      width={shot.w}
      height={shot.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className="block h-auto w-full"
    />
  );
  return (
    <div className={`relative mx-auto rounded-[2.4rem] bg-ink p-2 shadow-2xl shadow-ink/30 ring-1 ring-white/10 ${className}`}>
      <div className="overflow-hidden rounded-[1.9rem] bg-sand">
        {zoom ? (
          <Zoomable shot={SHOTS[full ?? id]} alt={alt} className="rounded-[1.9rem]">
            {img}
          </Zoomable>
        ) : (
          img
        )}
      </div>
    </div>
  );
}

/** Ventana de navegador para pantallas de escritorio. */
export function BrowserShot({ id, alt, className = '', zoom = true }) {
  const shot = SHOTS[id];
  const img = (
    <img
      src={shot.src}
      width={shot.w}
      height={shot.h}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full"
    />
  );
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-xl shadow-ink/15 ring-1 ring-ink/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-sand-100 bg-sand-100 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-sand-200" />
        <span className="h-2 w-2 rounded-full bg-sand-200" />
        <span className="h-2 w-2 rounded-full bg-sand-200" />
      </div>
      {zoom ? (
        <Zoomable shot={shot} alt={alt}>
          {img}
        </Zoomable>
      ) : (
        img
      )}
    </div>
  );
}

/** Recorte de una captura, para las tarjetas. Con `zoom`, al tocar se abre la captura completa. */
export function Thumb({ id, full, alt, className = '', position = '50% 0%', contain = false, zoom = true }) {
  const shot = SHOTS[id];
  const img = (
    <img
      src={shot.src}
      width={shot.w}
      height={shot.h}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: contain ? '50% 50%' : position }}
      className={`block h-full w-full ${
        contain ? 'object-contain' : 'object-cover transition-transform duration-300 ease-out-strong hover:scale-[1.03]'
      }`}
    />
  );
  const frame = `overflow-hidden rounded-2xl ring-1 ring-ink/10 ${className}`;
  return zoom ? (
    <Zoomable shot={SHOTS[full]} alt={alt} className={frame}>
      {img}
    </Zoomable>
  ) : (
    <div className={frame}>{img}</div>
  );
}

/** Recorte de una ventana emergente (modal) de la app, sin marco de navegador. */
export function CardShot({ id, alt, className = 'w-48' }) {
  const shot = SHOTS[id];
  return (
    <div className={`mx-auto overflow-hidden rounded-3xl shadow-xl shadow-ink/20 ring-1 ring-ink/10 ${className}`}>
      <Zoomable shot={shot} alt={alt}>
        <img src={shot.src} width={shot.w} height={shot.h} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </Zoomable>
    </div>
  );
}
