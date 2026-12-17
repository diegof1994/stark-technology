/**
 * Categorias (rubros) de la tienda Stack Technology.
 * Cada rubro tiene su icono, color de acento y una imagen de portada real.
 */
export const CATEGORIES = [
  {
    id: 'car',
    label: 'Car Tech',
    shortLabel: 'Car',
    icon: 'car',
    accent: 'blue',
    cover: '/productos/soporte-auto-cierre-auto.svg',
    description: 'Auto-clamp wireless mounts, fast car chargers, Bluetooth adapters and tire inflators.',
  },
  {
    id: 'audio',
    label: 'Wireless Earbuds',
    shortLabel: 'Audio',
    icon: 'headphones',
    accent: 'violet',
    cover: '/productos/auriculares-anc.svg',
    description: 'True wireless earbuds with noise cancelling, all-day battery and pocket-size cases.',
  },
  {
    id: 'wearables',
    label: 'Smartwatches & Bands',
    shortLabel: 'Wearables',
    icon: 'watch',
    accent: 'emerald',
    cover: '/productos/smartwatch-amoled.svg',
    description: 'Fitness trackers and smartwatches with notifications, workouts and multi-day battery.',
  },
  {
    id: 'projectors',
    label: 'Portable Projectors',
    shortLabel: 'Projectors',
    icon: 'projector',
    accent: 'amber',
    cover: '/productos/proyector-smart.svg',
    description: 'Smart LED projectors for movie nights at home, in the backyard or on the road.',
  },
  {
    id: 'creators',
    label: 'Creator Gear',
    shortLabel: 'Creators',
    icon: 'mic',
    accent: 'rose',
    cover: '/productos/microfono-corbatero-dual.svg',
    description: 'Wireless lavalier mics, ring lights and tripods for shooting with your phone.',
  },
  {
    id: 'power',
    label: 'Power & Connectivity',
    shortLabel: 'Power',
    icon: 'battery',
    accent: 'sky',
    cover: '/productos/powerbank-magnetico.svg',
    description: 'Magnetic power banks, high-capacity batteries and WiFi range extenders.',
  },
];

/** Devuelve la etiqueta legible de una categoria a partir de su id. */
export const getCategoryLabel = (id) =>
  CATEGORIES.find((c) => c.id === id)?.label ?? id;
