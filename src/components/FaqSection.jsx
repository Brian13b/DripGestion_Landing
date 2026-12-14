import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: '¿Hay que instalar algo en el celular?',
    a: 'No pasa por Google Play ni App Store. Se abre desde el navegador y, si querés, la guardás en la pantalla de inicio para que quede como una app más. Funciona en Android y en iPhone.',
  },
  {
    q: '¿Sirve solo para agua y soda?',
    a: 'Arrancó ahí, pero el catálogo es tuyo: podés cargar gaseosas, cervezas, cajones, packs, hielo o insumos, y marcar cuáles son retornables y cuáles no.',
  },
  {
    q: '¿Cómo controla los envases retornables?',
    a: 'Cada cliente tiene su saldo de envases. En cada entrega cargás cuántos dejás y cuántos retirás, y el saldo se actualiza. También podés registrar una devolución sin entrega.',
  },
  {
    q: '¿DripGestión cobra por mí a mis clientes?',
    a: 'No. Registra cómo te pagan (efectivo, transferencia o a cuenta) y lleva el saldo de cada cliente, pero el dinero sigue yendo directo a vos.',
  },
  {
    q: '¿Mis clientes pueden ver su saldo?',
    a: 'Sí. Tienen un portal donde consultan lo que deben y sus movimientos, y un botón para hacerte el pedido por WhatsApp. Lleva el logo y los colores de tu distribuidora.',
  },
  {
    q: '¿Cómo empiezo?',
    a: 'Nos escribís por WhatsApp, nos contás cómo repartís y te mostramos el sistema cargado con productos y precios parecidos a los tuyos. Si te sirve, lo configuramos con tus datos reales.',
  },
];

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 sm:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal>
          <h2 id="faq-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            Preguntas que nos hacen seguido
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-sand-200 border-y border-sand-200">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left text-lg font-bold hover:text-ember-deep transition-colors duration-150 cursor-pointer"
                  >
                    {item.q}
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ease-out-strong ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out-strong ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-stone-deep leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
