import { useState } from 'react';
import { Link } from 'react-router-dom';

import { useToast } from '../context/ToastContext.jsx';
import Brand from './Brand.jsx';
import { IconArrowRight, IconInstagram, IconMail, IconWhatsapp } from './Icons.jsx';

/**
 * Footer - Pie de pagina de Stack Technology.
 *
 * Cuatro bloques: marca y propuesta de valor, accesos rapidos, rubros y una
 * zona de contacto con newsletter y metodos de pago.
 */
export default function Footer() {
  const toast = useToast();
  const [email, setEmail] = useState('');

  const columns = [
    {
      title: 'Categories',
      links: [
        { label: 'Car Tech', to: '/shop?category=car' },
        { label: 'Audio', to: '/shop?category=audio' },
        { label: 'Wearables', to: '/shop?category=wearables' },
        { label: 'Projectors', to: '/shop?category=projectors' },
        { label: 'Creators', to: '/shop?category=creators' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'All products', to: '/shop' },
        { label: 'Deals', to: '/shop?flash=true' },
        { label: 'Shipping', to: '/shop' },
        { label: 'Payments', to: '/shop' },
      ],
    },
  ];

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error('Enter a valid email to subscribe');
      return;
    }
    toast.success("Thanks! Our newsletter launches soon.");
    setEmail('');
  };

  const socials = [
    { Icon: IconInstagram, label: 'Instagram' },
    { Icon: IconWhatsapp, label: 'WhatsApp' },
    { Icon: IconMail, label: 'Email' },
  ];

  return (
    <footer className="relative mt-12 border-t border-line bg-surface-1">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* --- Marca --- */}
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Smart gadgets for your car, your desk and your day. Picked one by one and shipped from US warehouses.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  onClick={(event) => event.preventDefault()}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-colors hover:border-line-strong hover:text-strong"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* --- Columnas de enlaces --- */}
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold text-strong">{column.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="link-underline text-sm text-muted"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* --- Newsletter + medios de pago --- */}
        <div className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h4 className="font-display text-base font-semibold tracking-tight text-strong">
              Get new drops first
            </h4>
            <p className="mt-1.5 max-w-md text-sm text-muted">
              We email you when new gadgets or deals land. No spam.
            </p>
            <form onSubmit={submitNewsletter} className="mt-4 flex max-w-md gap-2">
              <label className="sr-only" htmlFor="newsletter-email">
                Email
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@email.com"
                className="field"
              />
              <button type="submit" className="btn-ember shrink-0">
                Subscribe
                <IconArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="lg:text-right">
            <h4 className="text-sm font-semibold text-strong">Payments</h4>
            <div className="mt-4 flex flex-wrap items-center gap-2 lg:justify-end">
              {['PayPal', 'Visa', 'Mastercard', 'Amex', 'Apple Pay'].map(
                (method) => (
                  <span
                    key={method}
                    className="rounded-md border border-line bg-surface-2 px-2.5 py-1.5 text-xs text-muted"
                  >
                    {method}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* --- Barra inferior --- */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-faint">
            &copy; {new Date().getFullYear()} Stack Technology. All rights reserved.
          </p>
          <p className="flex items-center gap-4 text-xs text-faint">
            <span>Shipping across the US</span>
            <Link to="/admin" className="hover:text-accent hover:underline">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
