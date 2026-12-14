import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import { formatARS, whatsappUrl, WA_MESSAGES } from '../config/site';

// Es una estimación con TUS números: no promete un ahorro, muestra cuánto tiempo
// y plata se van hoy en anotar, pasar en limpio y cuadrar la caja.

function Slider({ id, label, value, min, max, step, onChange, format }) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <label htmlFor={id} className="text-sm font-bold text-ink">{label}</label>
        <output htmlFor={id} className="text-lg font-black tabular-nums text-ember-deep">{format(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function SavingsCalculatorSection() {
  const [entregas, setEntregas] = useState(40);
  const [minutos, setMinutos] = useState(3);
  const [dias, setDias] = useState(24);
  const [valorHora, setValorHora] = useState(6000);

  const horasMes = (entregas * minutos * dias) / 60;
  const costoMes = horasMes * valorHora;

  return (
    <section aria-labelledby="calc-title" className="py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="max-w-2xl">
          <h2 id="calc-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            ¿Cuánto tiempo se te va hoy en papeles?
          </h2>
          <p className="mt-4 text-lg text-stone-deep">
            Anotar la entrega, pasarla en limpio, sumar cobros y cuadrar envases también cuesta. Ponelo en números con tu reparto.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6">
            <div className="rounded-3xl bg-white border border-sand-200 p-7 sm:p-9 space-y-8">
              <Slider id="entregas" label="Entregas por día" value={entregas} min={10} max={150} step={5} onChange={setEntregas} format={(v) => v} />
              <Slider id="minutos" label="Minutos por entrega entre anotar, pasar en limpio y cuadrar" value={minutos} min={1} max={10} step={1} onChange={setMinutos} format={(v) => `${v} min`} />
              <Slider id="dias" label="Días de reparto por mes" value={dias} min={10} max={30} step={1} onChange={setDias} format={(v) => v} />
              <Slider id="valor" label="Lo que vale una hora de trabajo" value={valorHora} min={3000} max={15000} step={500} onChange={setValorHora} format={formatARS} />
            </div>

            <div className="glass rounded-3xl p-7 sm:p-9 flex flex-col justify-between bg-ember-tint/50">
              <div aria-live="polite">
                <p className="text-sm font-bold text-stone-deep">Hoy te llevan, por mes</p>
                <p className="mt-1 text-5xl font-black tracking-tight tabular-nums">
                  {Math.round(horasMes)} <span className="text-2xl font-bold">horas</span>
                </p>
                <p className="mt-3 text-sm font-bold text-stone-deep">Que equivalen a</p>
                <p className="mt-1 text-3xl font-black tabular-nums text-ember-deep">{formatARS(Math.round(costoMes / 100) * 100)}</p>
              </div>
              <p className="mt-6 text-sm text-stone-deep leading-relaxed">
                Es una estimación con los datos que cargaste. Contanos cómo repartís y vemos cuánto de eso se puede sacar.
              </p>
              <a
                href={whatsappUrl(WA_MESSAGES.calculator)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark mt-6 group"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Contarnos cómo reparto
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
