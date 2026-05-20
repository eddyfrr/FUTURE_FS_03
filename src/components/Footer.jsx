import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiMessageCircle } from 'react-icons/fi';
import { business } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-coffee-100 bg-cream-100/60">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-2xl font-semibold text-coffee-700">{business.name}</div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-coffee-500">
            {business.tagline}. A neighbourhood café in Masaki, open all week.
          </p>
          <div className="mt-5 flex gap-3 text-coffee-600">
            <a href={business.socials.instagram} aria-label="Instagram" className="rounded-full border border-coffee-200 p-2 transition hover:bg-coffee-600 hover:text-cream-50">
              <FiInstagram />
            </a>
            <a href={business.socials.facebook} aria-label="Facebook" className="rounded-full border border-coffee-200 p-2 transition hover:bg-coffee-600 hover:text-cream-50">
              <FiFacebook />
            </a>
            <a href={business.socials.whatsapp} aria-label="WhatsApp" className="rounded-full border border-coffee-200 p-2 transition hover:bg-coffee-600 hover:text-cream-50">
              <FiMessageCircle />
            </a>
          </div>
        </div>

        <div>
          <div className="mb-3 text-xs font-medium uppercase tracking-widest text-terra-500">Visit</div>
          <p className="text-sm leading-relaxed text-coffee-500">{business.address}</p>
          <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="mt-2 block text-sm text-coffee-600 hover:text-terra-500">
            {business.phone}
          </a>
          <a href={`mailto:${business.email}`} className="mt-1 block text-sm text-coffee-600 hover:text-terra-500">
            {business.email}
          </a>
        </div>

        <div>
          <div className="mb-3 text-xs font-medium uppercase tracking-widest text-terra-500">Hours</div>
          <ul className="space-y-1 text-sm text-coffee-500">
            {business.hours.map((h) => (
              <li key={h.day} className="flex justify-between">
                <span>{h.day}</span>
                <span className="text-coffee-700">{h.time}</span>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="mt-4 inline-flex text-sm font-medium text-terra-500 hover:text-terra-600">
            Reserve a table →
          </Link>
        </div>
      </div>

      <div className="border-t border-coffee-100">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-coffee-400 md:flex-row">
          <div>© {new Date().getFullYear()} {business.name}. All rights reserved.</div>
          <div>FUTURE_FS_03 · Built by Edmund Rwegasira</div>
        </div>
      </div>
    </footer>
  );
}
