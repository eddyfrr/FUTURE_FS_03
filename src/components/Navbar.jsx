import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { business } from '../data/site.js';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Visit' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled
          ? 'border-b border-coffee-100/60 bg-cream-50/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-xl font-semibold text-coffee-700">{business.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary px-5 py-2 text-sm">Reserve</Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-coffee-200 text-coffee-600 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <nav className="container-x flex flex-col gap-1 pb-6 pt-2">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-coffee-600/10 text-coffee-700'
                      : 'text-coffee-600 hover:bg-coffee-600/5'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link onClick={() => setOpen(false)} to="/contact" className="btn-primary mt-2 justify-center">
              Reserve a table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-coffee-600 text-cream-50 shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8z" />
        <path d="M16 10h2a3 3 0 1 1 0 6h-2" />
        <path d="M7 4c.6 1 .6 2 0 3M11 4c.6 1 .6 2 0 3M14 4c.6 1 .6 2 0 3" />
      </svg>
    </span>
  );
}
