/** Utilidades de formato para toda la aplicacion. */

/** Formatea un numero como dolares (USD). */
export const formatPrice = (value) => {
  const amount = Number(value) || 0;
  // Montos enteros sin ".00"; con centavos llevan 2 decimales.
  const decimals = Number.isInteger(Math.round(amount * 100) / 100) ? 0 : 2;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

/** Formatea un numero simple con separador de miles. */
export const formatNumber = (value) =>
  new Intl.NumberFormat('en-US').format(Number(value) || 0);

/** Normaliza texto para busquedas: sin acentos ni mayusculas. */
export const normalize = (value = '') =>
  String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/** Genera un id unico para elementos locales. */
export const uid = () => Math.random().toString(36).slice(2, 10);

/** Convierte un texto en un slug SEO-friendly. */
export const slugify = (text = '') =>
  normalize(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Calcula el descuento porcentual entre precio actual y precio anterior. */
export const discountPercent = (price, compareAtPrice) => {
  const p = Number(price);
  const c = Number(compareAtPrice);
  if (!c || c <= p) return 0;
  return Math.round(((c - p) / c) * 100);
};

/** Devuelve las iniciales de un nombre (para avatares). */
export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

/** Formatea una fecha ISO a formato legible es-AR. */
export const formatDate = (iso) => {
  if (!iso) return '-';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '-';
  }
};
