import { Users, Package, Wallet, BookOpen, LayoutGrid, MapPin, Tag, User } from 'lucide-react';

/**
 * Maqueta de la pantalla de inicio de la app. Los datos son de ejemplo
 * (no representan a ningún cliente real).
 */
const ACTIVIDAD = [
  { nombre: 'Almacén Don Juan', detalle: '3 bidones 20L · 2 packs soda', monto: '$21.400', estado: 'Entregado', tono: 'ok' },
  { nombre: 'Kiosco El Paso', detalle: '1 cajón cerveza · hielo x4', monto: '$38.900', estado: 'Pendiente', tono: 'pend' },
];

export function PhoneMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-64 rounded-[2.4rem] bg-ink p-2 shadow-2xl shadow-ink/30 ring-1 ring-white/10 select-none"
    >
      <div className="rounded-[1.9rem] overflow-hidden bg-sand">
        <div className="bg-ink px-5 pt-3 pb-4 text-white">
          <div className="flex items-center justify-between text-[10px] font-semibold text-white/70 mb-3">
            <span>12:09</span>
            <span className="w-14 h-1.5 rounded-full bg-white/20" />
            <span>100%</span>
          </div>
          <p className="text-[13px] font-bold leading-tight">Buenos días, Juan</p>
          <p className="text-[10px] text-ember-soft font-medium mt-0.5">Ruta 3 · Zona Norte · 14 paradas</p>
        </div>
        <div className="h-1 bg-ember" />

        <div className="p-2.5 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            <Stat icon={Users} label="Clientes" value="48" />
            <Stat icon={Package} label="Envases en calle" value="124" />
            <Stat icon={Wallet} label="Cobrado hoy" value="$186.400" accent />
            <Stat icon={BookOpen} label="A cuenta" value="$42.500" />
          </div>

          <p className="text-[9px] font-bold text-stone px-1 pt-1">Actividad de la ruta</p>
          {ACTIVIDAD.map((a) => (
            <div key={a.nombre} className="bg-white rounded-xl border border-sand-100 p-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-bold truncate">{a.nombre}</p>
                <p className="text-[8px] text-stone truncate">{a.detalle}</p>
                <p className="text-[9px] font-bold mt-0.5">{a.monto}</p>
              </div>
              <span
                className={`text-[8px] font-bold px-2 py-1 rounded-full shrink-0 ${
                  a.tono === 'ok' ? 'bg-emerald-100 text-emerald-800' : 'bg-ember-tint text-ember-dark'
                }`}
              >
                {a.estado}
              </span>
            </div>
          ))}

          <div className="bg-ink text-white rounded-xl px-3 py-2.5 flex items-center justify-between text-[10px] font-bold">
            <span>Siguiente: Panadería Central</span>
            <span className="text-ember-soft">→</span>
          </div>
        </div>

        <div className="border-t border-sand-100 bg-white px-3 py-2 flex justify-between text-[8px] font-semibold text-stone">
          <Tab icon={LayoutGrid} label="Inicio" active />
          <Tab icon={Users} label="Clientes" />
          <Tab icon={MapPin} label="Rutas" />
          <Tab icon={Tag} label="Precios" />
          <Tab icon={User} label="Portal" />
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, accent }) {
  return (
    <div className={`rounded-xl p-2.5 ${accent ? 'bg-ember text-white' : 'bg-white border border-sand-100'}`}>
      <div className="flex items-center gap-1.5 mb-1">
        <Icon size={10} className={accent ? 'text-white' : 'text-ember-deep'} />
        <span className={`text-[8px] font-bold ${accent ? 'text-white/90' : 'text-stone'}`}>{label}</span>
      </div>
      <p className="text-sm font-black leading-none">{value}</p>
    </div>
  );
}

function Tab({ icon: Icon, label, active }) {
  return (
    <span className={`flex flex-col items-center gap-0.5 ${active ? 'text-ember-deep' : ''}`}>
      <Icon size={11} />
      {label}
    </span>
  );
}
