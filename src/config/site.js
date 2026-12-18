/**
 * Datos de contacto, precios y contenido que cambian sin tocar los componentes.
 * Todo lo marcado con PENDIENTE hay que completarlo con el dato real.
 */

// PENDIENTE: número real de WhatsApp (código de país + área + número, solo dígitos).
// Ejemplo Mendoza: 5492614123456. Mientras sea el de ejemplo, los botones abren
// WhatsApp sin destinatario real.
export const WHATSAPP_NUMBER = '5490000000000';
export const WHATSAPP_IS_PLACEHOLDER = WHATSAPP_NUMBER === '5490000000000';

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WA_MESSAGES = {
  demo: 'Hola, quiero ver una demo de DripGestión.',
  plan: (plan) => `Hola, quiero consultar por el plan ${plan} de DripGestión.`,
  custom: 'Hola, tengo una operación más grande y quiero hablar de un plan a medida.',
  calculator: 'Hola, estuve con la calculadora de DripGestión y quiero contarles cómo repartimos hoy.',
};

// PENDIENTE: ID de YouTube del video real de la demo (el de 1 minuto en celular).
// Mientras sea null, la sección muestra un aviso en lugar de un video de prueba.
export const DEMO_VIDEO_ID = null;

export const SIGNATURE = {
  name: 'GB Soluciones Digitales',
  url: 'https://gbsolucionesdigitales.com.ar',
};

// Precios y límites confirmados el 2026-12-14. Valores en pesos argentinos, por mes.
export const PRICING_NOTE =
  'Valores mensuales en pesos argentinos.';

export const PLANS = [
  {
    id: 'basico',
    name: 'Básico',
    price: 24900,
    forWho: 'Un solo repartidor que quiere dejar el cuaderno.',
    features: [
      '1 repartidor',
      'Clientes, rutas y entregas',
      'Catálogo y precios',
      'Control de envases retornables',
      'Cobros y cuenta corriente',
      'Cierre de caja del día',
    ],
  },
  {
    id: 'avanzado',
    name: 'Avanzado',
    price: 39900,
    forWho: 'Varios repartidores y un dueño que necesita cerrar la caja.',
    highlighted: true,
    features: [
      'Hasta 3 repartidores',
      'Todo lo del plan Básico',
      'Auditoría del equipo: caja por repartidor y por mes',
      'Portal para que tus clientes vean su saldo',
      'Métricas del negocio',
    ],
  },
  {
    id: 'completo',
    name: 'Completo',
    price: 69900,
    forWho: 'Distribuidoras con equipo grande y mucho movimiento.',
    features: [
      'Repartidores sin límite',
      'Todo lo del plan Avanzado',
      'Tu logo y tus colores en el portal',
      'Subdominio propio para tu portal',
      'Soporte por WhatsApp con prioridad',
    ],
  },
];

export const formatARS = (n) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(n);
