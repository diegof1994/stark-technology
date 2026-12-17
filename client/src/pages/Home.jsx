import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

import ProductCard from '../components/ProductCard.jsx';
import {
  CATEGORY_ICONS,
  IconArrowRight,
  IconHeadset,
  IconLock,
  IconMail,
  IconShield,
  IconTruck,
} from '../components/Icons.jsx';
import { getCategories, getFlashProducts, getProducts } from '../api/client.js';
import { formatPrice } from '../utils/format.js';

/**
 * Home - Portada de Stack Technology US.
 *
 * Sigue la estructura de una tienda clasica (portada con llamados a la accion,
 * mosaicos de categorias, ofertas, catalogo con filtros, beneficios y contacto)
 * con una estetica oscura y tecnologica: grilla de fondo, brillo violeta y cian,
 * tipografia Space Grotesk y productos flotando sobre una plataforma de luz.
 */

/** Direccion de atencion al cliente: reemplazar por la real antes de lanzar. */
const SUPPORT_EMAIL = 'support@stacktechnology.store';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A-Z' },
];

const BENEFITS = [
  { Icon: IconTruck, title: 'Free US shipping', text: 'On orders over $49, with tracking' },
  { Icon: IconShield, title: '30-day returns', text: 'Changed your mind? Send it back' },
  { Icon: IconLock, title: 'Secure checkout', text: 'PayPal and all major cards' },
  { Icon: IconHeadset, title: 'Real humans on support', text: 'We answer every email' },
];

/** Encabezado de seccion: etiqueta chica, titulo grande y enlace opcional. */
function SectionHead({ kicker, title, to, linkLabel, aside }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-accent">{kicker}</p>
        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-strong sm:text-4xl">
          {title}
        </h2>
      </div>
      {to && (
        <Link to={to} className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
          {linkLabel}
          <IconArrowRight className="h-4 w-4" />
        </Link>
      )}
      {aside}
    </div>
  );
}

/** Tres productos flotando sobre una plataforma de luz, con tarjetas de datos. */
function HeroStage({ products }) {
  const reduce = useReducedMotion();
  const [first, second, third] = products;
  const float = (delay) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -14, 0] },
          transition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay },
        };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* Plataforma de luz */}
      <div className="absolute inset-x-[10%] bottom-[12%] h-[14%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(122_92_255/0.7),transparent)] blur-md" />
      <div className="absolute inset-x-[16%] bottom-[14%] h-[6%] rounded-[50%] border border-[rgb(34_225_255/0.5)]" />

      {second && (
        <motion.div {...float(0.6)} className="absolute left-[2%] top-[22%] w-[42%]">
          <Link to={`/product/${second.id}`} aria-label={second.name}>
            <img src={second.image} alt="" className="w-full rounded-[28px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]" />
          </Link>
        </motion.div>
      )}
      {third && (
        <motion.div {...float(1.2)} className="absolute right-[2%] top-[30%] w-[38%]">
          <Link to={`/product/${third.id}`} aria-label={third.name}>
            <img src={third.image} alt="" className="w-full rounded-[28px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]" />
          </Link>
        </motion.div>
      )}
      {first && (
        <motion.div {...float(0)} className="absolute left-1/2 top-[6%] w-[52%] -translate-x-1/2">
          <Link to={`/product/${first.id}`} aria-label={first.name}>
            <img src={first.image} alt="" className="w-full rounded-[32px] ring-1 ring-white/15 shadow-[0_40px_80px_-24px_rgb(91_60_255/0.7)]" />
          </Link>
        </motion.div>
      )}

      {/* Tarjetas flotantes de datos */}
      {first && (
        <div className="absolute bottom-[2%] left-[4%] rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white backdrop-blur-md">
          <p className="text-[11px] text-white/60">Best seller</p>
          <p className="max-w-[12rem] truncate text-sm font-semibold">{first.name}</p>
          <p className="font-display text-xl font-bold text-[var(--color-amber-400)]">{formatPrice(first.price)}</p>
        </div>
      )}
      <div className="absolute right-[4%] top-[4%] rounded-2xl bg-[var(--color-amber-400)] px-4 py-3 text-[var(--color-navy-900)] shadow-xl">
        <p className="text-[11px] font-semibold">Holiday deals</p>
        <p className="font-display text-2xl font-bold leading-none">Up to 25% off</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [deals, setDeals] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data.categories ?? []))
      .catch(() => setCategories([]));
    getProducts({ sort: 'featured' })
      .then((data) => setProducts(data.products ?? []))
      .catch(() => setProducts([]));
    getFlashProducts()
      .then((data) => setDeals(data.products ?? []))
      .catch(() => setDeals([]));
  }, []);

  // Portada: el producto estrella primero y dos destacados de otros nichos.
  const heroProducts = useMemo(() => {
    const star = products.find((product) => product.id === 'soporte-auto-cierre-auto');
    const rest = products.filter((product) => product.featured && product.id !== star?.id);
    const picks = [];
    const seen = new Set();
    for (const product of rest) {
      if (seen.has(product.category)) continue;
      seen.add(product.category);
      picks.push(product);
    }
    return [star ?? picks.shift(), ...picks].filter(Boolean).slice(0, 3);
  }, [products]);

  const catalog = useMemo(() => {
    const list = products.filter((product) => {
      if (filter === 'all') return true;
      if (filter === 'deals') return product.flashSale;
      return product.category === filter;
    });
    const sorters = {
      featured: (a, b) => Number(b.featured) - Number(a.featured),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return [...list].sort(sorters[sort]);
  }, [products, filter, sort]);

  const chips = [
    { id: 'all', label: 'All' },
    ...categories.map((category) => ({ id: category.id, label: category.shortLabel || category.label })),
    { id: 'deals', label: 'Deals' },
  ];

  return (
    <div>
      {/* --- Portada --- */}
      <section className="relative overflow-hidden bg-[var(--color-navy-900)] text-white">
        <div aria-hidden="true" className="tech-grid absolute inset-0" />
        <div aria-hidden="true" className="tech-glow absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-32 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[var(--color-amber-400)] shadow-[0_0_12px_var(--color-amber-400)]" />
              Holiday tech drop 2026
            </span>
            <h1 className="mt-5 font-display !text-white text-[2.6rem] font-bold leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.2rem]">
              Gadgets that upgrade <span className="text-shine">your every day.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70">
              Car mounts that grab your phone, earbuds that mute the city, projectors that turn any
              wall into a cinema. Picked one by one and shipped from US warehouses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop?flash=true"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-amber-400)] px-6 py-3.5 text-sm font-bold text-[var(--color-navy-900)] transition hover:bg-[var(--color-amber-300)]"
              >
                Shop the deals
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                Explore all gadgets
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                { value: '6', label: 'Tech niches' },
                { value: '3-7', label: 'Day US delivery' },
                { value: '30', label: 'Day returns' },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="order-2 text-[11px] text-white/55">{stat.label}</dt>
                  <dd className="font-display text-3xl font-bold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {heroProducts.length > 0 && <HeroStage products={heroProducts} />}
        </div>
      </section>

      {/* --- Mosaicos de categorias (montados sobre la portada) --- */}
      {categories.length > 0 && (
        <section className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category, index) => {
              const CategoryIcon = CATEGORY_ICONS[category.id];
              return (
                <Link
                  key={category.id}
                  to={`/shop?category=${category.id}`}
                  className="group relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl bg-[var(--color-navy-800)] p-4 text-white shadow-card ring-1 ring-white/10"
                >
                  <img
                    src={category.cover}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-900)] via-[var(--color-navy-900)]/40 to-transparent" />
                  <div className="relative">
                    <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-amber-400)]">
                      {CategoryIcon && <CategoryIcon className="h-3.5 w-3.5" />}
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <p className="font-display text-lg font-bold leading-tight">{category.shortLabel}</p>
                    <span className="text-xs text-white/60 transition group-hover:text-white">Shop now</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* --- Ofertas --- */}
      {deals.length > 0 && (
        <section id="deals" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-16 sm:px-6 lg:px-8">
          <SectionHead kicker="Holiday prices" title="Deals of the season" to="/shop?flash=true" linkLabel="See all deals" />
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {deals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* --- Catalogo con filtros --- */}
      <section id="shop" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-16 pt-16 sm:px-6 lg:px-8">
        <SectionHead
          kicker="Full catalog"
          title="Every gadget we carry"
          aside={<p className="text-sm text-muted">{catalog.length} products</p>}
        />
        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-surface-1 p-3 shadow-card ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilter(chip.id)}
                aria-pressed={filter === chip.id}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  filter === chip.id
                    ? 'border-[var(--color-navy-900)] bg-[var(--color-navy-900)] text-white'
                    : 'border-line text-body hover:border-accent hover:text-accent'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-muted">
            Sort
            <select
              id="home-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="field !w-auto !py-2 text-sm"
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {catalog.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {products.length > 0 && catalog.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">No gadgets here yet. Try another category.</p>
        )}
      </section>

      {/* --- Beneficios --- */}
      <section className="border-y border-line bg-surface-1">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {BENEFITS.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember-100 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-strong">{title}</p>
                <p className="mt-0.5 text-xs text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* --- Contacto --- */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-navy-900)] p-8 text-white sm:p-12">
          <div aria-hidden="true" className="tech-grid absolute inset-0" />
          <div aria-hidden="true" className="tech-glow absolute inset-0 opacity-70" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[var(--color-amber-400)]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Questions before you buy?</h2>
              <p className="mt-3 max-w-md text-sm text-white/70">
                Compatibility, shipping times, a gift for someone specific. Write to us and a real person
                answers.
              </p>
            </div>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur transition hover:bg-white/15"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--color-ember-500)]">
                <IconMail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Email us</span>
                <span className="block text-sm text-white/70">{SUPPORT_EMAIL}</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
