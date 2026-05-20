import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiCopy, FiExternalLink, FiMail, FiMapPin, FiMessageCircle, FiPhone, FiClock } from 'react-icons/fi';
import { business } from '../data/site.js';
import usePageMeta from '../lib/usePageMeta.js';

const EMPTY = { name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' };

const buildMessage = (form) =>
  `Hi ${business.name}, I'd like to reserve a table.\n` +
  `Name: ${form.name}\n` +
  `Email: ${form.email}` +
  (form.phone ? `\nPhone: ${form.phone}` : '') +
  `\nGuests: ${form.guests}\nWhen: ${form.date} at ${form.time}` +
  (form.notes ? `\nNotes: ${form.notes}` : '');

const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function Contact() {
  usePageMeta({
    title: 'Visit & Reserve',
    description: `Reserve a table at ${business.name}. ${business.address}. WhatsApp ${business.phone}.`,
  });

  const [form, setForm] = useState(EMPTY);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const reservationMessage = useMemo(() => buildMessage(form), [form]);
  const whatsappUrl = `${business.socials.whatsapp}?text=${encodeURIComponent(reservationMessage)}`;

  const submit = (e) => {
    e.preventDefault();
    setErr('');
    if (!form.name.trim() || form.name.trim().length < 2) return setErr('Please enter your name.');
    if (!isEmail(form.email)) return setErr('Please enter a valid email address.');
    if (!form.date) return setErr('Pick a date for your reservation.');
    if (form.date < todayISO()) return setErr('Please pick a date in the future.');
    if (!form.time) return setErr('Pick a time for your reservation.');

    // Try to open WhatsApp Web/native app pre-filled. If the popup is blocked,
    // the success state still shows a fallback link + copy button.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setDone(true);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(reservationMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  const reset = () => {
    setDone(false);
    setForm(EMPTY);
    setErr('');
  };

  // OpenStreetMap bbox centred on business.geo (~0.01° box)
  const { lat, lng } = business.geo;
  const delta = 0.008;
  const bbox = `${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}`;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;

  return (
    <section className="container-x py-16 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">Visit</span>
        <h1 className="heading mt-3">Reserve a table.</h1>
        <p className="subheading mt-4">
          Walk-ins always welcome. For groups of four or more, a reservation makes life easier.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="card-soft space-y-4 p-6 md:p-8"
          noValidate
        >
          {done ? (
            <div className="grid place-items-center gap-4 py-8 text-center">
              <FiCheckCircle className="text-5xl text-sage-500" aria-hidden="true" />
              <div className="font-display text-2xl text-coffee-700">Reservation request sent.</div>
              <p className="max-w-md text-coffee-500">
                We've opened WhatsApp with your details. Hit <strong>send</strong> there and we'll confirm your table within an hour during opening times.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  <FiMessageCircle /> Open WhatsApp again
                </a>
                <button type="button" onClick={copyMessage} className="btn-outline">
                  <FiCopy /> {copied ? 'Copied' : 'Copy message'}
                </button>
                <button type="button" onClick={reset} className="btn-outline">
                  Send another
                </button>
              </div>
              <details className="mt-4 max-w-md text-left text-sm text-coffee-500">
                <summary className="cursor-pointer text-coffee-600">Preview message</summary>
                <pre className="mt-2 whitespace-pre-wrap rounded-2xl border border-coffee-200 bg-cream-50 p-3 font-sans text-xs leading-relaxed">{reservationMessage}</pre>
              </details>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name *">
                  <input className="input-soft" value={form.name} onChange={update('name')} required autoComplete="name" />
                </Field>
                <Field label="Email *">
                  <input type="email" className="input-soft" value={form.email} onChange={update('email')} required autoComplete="email" />
                </Field>
                <Field label="Phone">
                  <input type="tel" className="input-soft" value={form.phone} onChange={update('phone')} autoComplete="tel" placeholder="+255 …" />
                </Field>
                <Field label="Guests">
                  <select className="input-soft" value={form.guests} onChange={update('guests')}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                    <option value="9+">9 or more</option>
                  </select>
                </Field>
                <Field label="Date *">
                  <input type="date" className="input-soft" value={form.date} min={todayISO()} onChange={update('date')} required />
                </Field>
                <Field label="Time *">
                  <input type="time" className="input-soft" value={form.time} onChange={update('time')} required />
                </Field>
              </div>
              <Field label="Anything we should know?">
                <textarea
                  rows={4}
                  className="input-soft resize-none"
                  value={form.notes}
                  onChange={update('notes')}
                  placeholder="Birthday, dietary needs, high-chair, etc."
                />
              </Field>

              {err && (
                <div role="alert" className="rounded-2xl border border-terra-500/40 bg-terra-500/10 px-4 py-3 text-sm text-terra-600">
                  {err}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button type="submit" className="btn-primary">
                  <FiMessageCircle /> Send via WhatsApp
                </button>
                <a href={`mailto:${business.email}?subject=Reservation%20request&body=${encodeURIComponent(reservationMessage)}`} className="btn-outline">
                  <FiMail /> Email instead
                </a>
              </div>
              <p className="pt-1 text-xs text-coffee-400">
                We never store this form on our side — it just opens a pre-filled message in WhatsApp.
              </p>
            </>
          )}
        </motion.form>

        <div className="space-y-5">
          <InfoRow icon={FiMapPin} title="Where" body={business.address} />
          <InfoRow
            icon={FiPhone}
            title="Phone"
            body={
              <a className="hover:text-terra-500" href={`tel:${business.phone.replace(/\s/g, '')}`}>
                {business.phone}
              </a>
            }
          />
          <InfoRow
            icon={FiMail}
            title="Email"
            body={
              <a className="hover:text-terra-500" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            }
          />
          <div className="rounded-3xl border border-coffee-100 bg-cream-50 p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terra-500">
              <FiClock aria-hidden="true" /> Opening hours
            </div>
            <ul className="space-y-2 text-sm text-coffee-600">
              {business.hours.map((h) => (
                <li key={h.day} className="flex justify-between">
                  <span>{h.day}</span>
                  <span className="text-coffee-700">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl border border-coffee-100">
            <iframe
              title={`Map showing ${business.name}`}
              src={mapSrc}
              className="h-64 w-full"
              loading="lazy"
            />
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 border-t border-coffee-100 bg-cream-50 px-4 py-2.5 text-xs font-medium text-coffee-600 transition hover:bg-cream-100"
            >
              View larger map <FiExternalLink />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-coffee-400">{label}</span>
      {children}
    </label>
  );
}

function InfoRow({ icon: Icon, title, body }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl border border-coffee-100 bg-cream-50 p-5">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-coffee-600 text-cream-50" aria-hidden="true">
        <Icon />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-coffee-400">{title}</div>
        <div className="mt-0.5 text-coffee-700">{body}</div>
      </div>
    </div>
  );
}
