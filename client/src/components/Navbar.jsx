import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';
import Brand from './Brand.jsx';
import { IconCart, IconClose, IconMenu, IconSearch, IconTruck } from './Icons.jsx';

/** Rubros que se muestran en la barra de categorias. */
export const NAV_CATEGORIES = [
  { id: 'car', label: 'Car Tech' },
  { id: 'audio', label: 'Audio' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'projectors', label: 'Projectors' },
  { id: 'creators', label: 'Creators' },
  { id: 'power', label: 'Power' },
];

/**
 * Navbar - Cabecera de tienda convencional.
 *
 * Tres franjas: aviso de envio, fila principal (logo + buscador + carrito) y
 * barra de categorias. En celular las categorias van en un menu desplegable.
 */
export default function Navbar() {
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const [term, setTerm] = useState(params.get('q') ?? '');

  useEffect(() => {
    setMobileOpen(false);
    setTerm(new URLSearchParams(location.search).get('q') ?? '');
  }, [location.pathname, location.search]);

  const submit = (event) => {
    event.preventDefault();
    const value = term.trim();
    navigate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop');
  };

  const activeCategory = location.pathname === '/shop' ? params.get('category') : null;
  const linkClass = (active) =>
    `whitespace-nowrap py-3 text-sm transition-colors ${
      active ? 'font-semibold text-[var(--color-amber-400)]' : 'text-white/75 hover:text-white'
    }`;

  const searchForm = (
    <form onSubmit={submit} role="search" className="relative w-full">
      <input
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Search gadgets, brands and more..."
        aria-label="Search the store"
        className="h-11 w-full rounded-full border border-line-strong bg-surface-1 pl-5 pr-12 text-sm text-strong outline-none transition placeholder:text-faint focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-accent text-on-accent transition hover:bg-accent-strong"
      >
        <IconSearch className="h-4 w-4" />
      </button>
    </form>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface-1">
      {/* --- Aviso superior --- */}
      <div className="bg-[linear-gradient(90deg,#5b3cff,#22a6ff)] text-white">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-medium">
          <IconTruck className="h-3.5 w-3.5 shrink-0" />
          Free US shipping over $49
          <span className="hidden sm:inline">and 30-day returns</span>
        </p>
      </div>

      {/* --- Fila principal --- */}
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
          className="grid h-10 w-10 place-items-center rounded-full text-body hover:bg-surface-2 lg:hidden"
        >
          {mobileOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>

        <Brand />

        <div className="hidden flex-1 md:block">{searchForm}</div>

        <button
          type="button"
          onClick={openCart}
          aria-label={`Open cart (${count} items)`}
          className="relative ml-auto flex items-center gap-2 rounded-full px-3 py-2 text-strong transition hover:bg-surface-2 md:ml-0"
        >
          <span className="relative">
            <IconCart className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-on-accent">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </span>
          <span className="hidden text-sm font-medium lg:inline">My cart</span>
        </button>
      </div>

      {/* --- Buscador en celular --- */}
      <div className="px-4 pb-3 md:hidden">{searchForm}</div>

      {/* --- Barra de categorias (desktop) --- */}
      <nav className="hidden bg-[var(--color-navy-900)] lg:block" aria-label="Categories">
        <div className="mx-auto flex max-w-7xl items-center gap-7 px-8">
          <NavLink to="/shop" end className={() => linkClass(location.pathname === '/shop' && !activeCategory && !params.get('flash'))}>
            All products
          </NavLink>
          {NAV_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className={linkClass(activeCategory === category.id)}
            >
              {category.label}
            </Link>
          ))}
          <Link
            to="/shop?flash=true"
            className={`ml-auto ${linkClass(params.get('flash') === 'true')} font-semibold !text-[var(--color-amber-400)]`}
          >
            Deals
          </Link>
        </div>
      </nav>

      {/* --- Menu movil --- */}
      {mobileOpen && (
        <nav className="border-t border-line bg-surface-1 px-4 pb-4 lg:hidden" aria-label="Categories">
          <Link to="/shop" className="block border-b border-line py-3 text-base text-strong">
            All products
          </Link>
          {NAV_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className="block border-b border-line py-3 text-base text-strong"
            >
              {category.label}
            </Link>
          ))}
          <Link to="/shop?flash=true" className="block py-3 text-base font-semibold text-accent">
            Deals
          </Link>
        </nav>
      )}
    </header>
  );
}
