import { useState } from 'react';
import { Link } from 'react-router-dom';

import QuickView from './QuickView.jsx';

import { useCart } from '../context/CartContext.jsx';
import { discountPercent, formatPrice } from '../utils/format.js';
import { FALLBACK_IMAGE } from '../utils/fallbackImage.js';
import { flashPricing } from '../utils/flash.js';

export const INSTALLMENTS = 6;
export const FREE_SHIPPING_FROM = 49;

/**
 * ProductCard - Tarjeta de producto estilo tienda convencional.
 *
 * Foto, nombre, precio (con el anterior tachado si hay descuento), cuotas,
 * envio gratis cuando corresponde y boton de agregar al carrito.
 * No muestra datos internos (stock exacto, SKU, rubro tecnico).
 */
export default function ProductCard({ product }) {
  const { addItem, openCart } = useCart();
  const [quickOpen, setQuickOpen] = useState(false);

  // Precio "antes": el de la oferta si existe, si no el compareAtPrice.
  const flash = flashPricing(product);
  const before = flash?.original ?? product.compareAtPrice;
  const discount = discountPercent(product.price, before);

  const outOfStock = product.stock <= 0;
  const lastUnits = !outOfStock && product.stock <= 5;
  const freeShipping = product.price >= FREE_SHIPPING_FROM;

  const handleAdd = (event) => {
    event.preventDefault();
    if (outOfStock) return;
    addItem(product, 1);
    openCart();
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface-1 ring-1 ring-line transition-shadow duration-200 hover:shadow-lift">
      <button
        type="button"
        onClick={() => setQuickOpen(true)}
        aria-label={`Quick view: ${product.name}`}
        className="relative block aspect-square w-full overflow-hidden bg-surface-2"
      >
        <img
          src={product.image || FALLBACK_IMAGE}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-[var(--color-amber-400)] px-2 py-0.5 text-[11px] font-bold text-[var(--color-navy-900)] sm:left-3 sm:top-3 sm:px-2.5 sm:text-xs">
            {discount}% OFF
          </span>
        )}
        {outOfStock && (
          <span className="absolute inset-x-0 bottom-0 bg-strong/80 py-1.5 text-center text-xs font-semibold text-surface-1">
            Sold out
          </span>
        )}
        <span className="pointer-events-none absolute inset-x-3 bottom-3 rounded-full bg-surface-1/95 py-2 text-center text-xs font-semibold text-strong opacity-0 shadow-card transition-opacity duration-200 group-hover:opacity-100">
          Quick view
        </span>
      </button>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="line-clamp-2 min-h-[2.5rem] font-sans text-[13px] leading-5 sm:text-sm text-strong transition-colors group-hover:text-accent">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3">
          {discount > 0 && (
            <p className="text-xs text-faint line-through">{formatPrice(before)}</p>
          )}
          <p className="font-display text-lg font-bold text-strong tabular sm:text-[1.4rem]" style={{ fontStretch: '112%' }}>
            {formatPrice(product.price)}
          </p>
          {freeShipping && <p className="mt-0.5 text-xs font-semibold text-success">Free shipping</p>}
          {lastUnits && <p className="mt-0.5 text-xs text-warning">Only a few left</p>}
        </div>

        <div className="mt-auto pt-3 sm:pt-4">
        <button
          type="button"
          onClick={handleAdd}
          disabled={outOfStock}
          aria-label={`Add ${product.name} to cart`}
          className="w-full rounded-full border border-accent px-2 py-2 text-xs font-semibold sm:text-sm text-accent transition hover:bg-accent hover:text-on-accent disabled:cursor-not-allowed disabled:border-line disabled:text-faint disabled:hover:bg-transparent"
        >
          {outOfStock ? 'Sold out' : 'Add to cart'}
        </button>
        </div>
      </div>

      {quickOpen && <QuickView product={product} onClose={() => setQuickOpen(false)} />}
    </article>
  );
}
