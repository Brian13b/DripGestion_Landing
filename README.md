# DripGestión: landing

Página de presentación de DripGestión, el sistema de gestión para distribuidoras de agua, soda, hielo y bebidas. Explica qué hace, muestra los planes y lleva al visitante a pedir una demo por WhatsApp.

## Stack

React 19, Vite, Tailwind CSS v4 y lucide-react. Es una sola página, sin backend.

## Cómo correrla

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera dist/
npm run preview  # sirve dist/ para probarlo
npm run lint     # oxlint
```

## Qué se edita sin tocar los componentes

Todo vive en [`src/config/site.js`](src/config/site.js):

| Dato | Constante |
|---|---|
| Número de WhatsApp (solo dígitos, con código de país) | `WHATSAPP_NUMBER` |
| Mensajes que abre cada botón | `WA_MESSAGES` |
| ID de YouTube del video de la demo | `DEMO_VIDEO_ID` |
| Planes: nombre, precio, límites y lista de características | `PLANS` |
| Nota al pie de los precios | `PRICING_NOTE` |

Los precios (en pesos argentinos, por mes) son los confirmados el 2026-12-14. Los planes se cobran desde el panel SuperAdmin de la app; si cambian allá, hay que actualizarlos también acá.

## Antes de publicar

- Cargar el número real de WhatsApp: mientras sea el de ejemplo (`5490000000000`) los botones abren WhatsApp sin destinatario, y en desarrollo se muestra un aviso en la consola.
- Cargar `DEMO_VIDEO_ID`. Si es `null`, la sección del video muestra un aviso en lugar del video.

## Estructura

```
src/
  App.jsx            orden de las secciones
  config/site.js     datos editables
  components/
    Navbar, HeroSection, ProblemSolutionSection, FeaturesSection,
    DayOfDeliverySection, VideoDemoSection, SavingsCalculatorSection,
    PricingSection, FaqSection, FooterSection, FloatingWhatsApp
    PhoneMockup      maqueta del celular del hero (datos de ejemplo)
    Reveal           animación de entrada al hacer scroll
public/              logos e íconos
```

Los nombres y montos que aparecen en las maquetas son de ejemplo y no corresponden a ningún cliente real.
