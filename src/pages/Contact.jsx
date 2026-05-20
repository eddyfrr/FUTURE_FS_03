import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiMail, FiMapPin, FiPhone, FiClock } from 'react-icons/fi';
import { business } from '../data/site.js';

const EMPTY = { name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setErr('');
    if (!form.name || !form.email || !form.date || !form.time) {
      setErr('Please complete name, email, date and time.');
      return;
    }
    // Reservation requests open WhatsApp pre-filled. In production, this would
    // POST to the FUTURE_FS_02 CRM endpoint so reservations land as leads.
    const msg = encodeURIComponent(
      `Hi ${business.name}, I'd like to reserve a table.\n` +
        `Name: ${form.name}\nEmail: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ''}\n` +
        `Guests: ${form.guests}\nWhen: ${form.date} at ${form.time}${form.notes ? `\nNotes: ${form.notes}` : ''}`,
    );
    window.open(`${business.socials.whatsapp}?text=${msg}`, '_blank', 'noopener');
    setDone(true);
  };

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
          className="card-soft space-y-4 p-7"
        >
          {done ? (
            <div className="grid place-items-center gap-3 py-10 text-center">
              <FiCheckCircle className="text-4xl text-sage-500" />
              <div className="font-display text-2xl text-coffee-700">Reservation request sent.</div>
              <p className="max-w-md text-coffee-500">
                We've opened WhatsApp with your details. Hit send and we'll confirm your table within an hour during opening times.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setForm(EMPTY);
                }}
                className="btn-outline mt-2"
              >
                Send another
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name *">
                  <input className="input-soft" value={form.name} onChange={update('name')} required />
                </Field>
                <Field label="Email *">
                  <input type="email" className="input-soft" value={form.email} onChange={update('email')} required />
                </Field>
                <Field label="Phone">
                  <input className="input-soft" value={form.phone} onChange={update('phone')} />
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
                  <input type="date" className="input-soft" value={form.date} onChange={update('date')} required />
                </Field>
                <Field label="Time *">
                  <input type="time" className="input-soft" value={form.time} onChange={update('time')} required />
                </Field>
              </div>
              <Field label="Anything we should know?">
                <textarea rows={4} className="input-soft resize-none" value={form.notes} onChange={update('notes')} />
              </Field>

              {err && <div className="rounded-2xl border border-terra-500/40 bg-terra-500/10 px-4 py-3 text-sm text-terra-600">{err}</div>}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button type="submit" className="btn-primary">Send reservation</button>
                <a href={business.socials.whatsapp} className="btn-outline">Or chat on WhatsApp</a>
              </div>
            </>
          )}
        </motion.form>

        <div className="space-y-5">
          <InfoRow icon={FiMapPin} title="Where" body={business.address} />
          <InfoRow
            icon={FiPhone}
            title="Phone"
            body={<a className="hover:text-terra-500" href={`tel:${business.phone.replace(/\s/g, '')}`}>{business.phone}</a>}
          />
          <InfoRow
            icon={FiMail}
            title="Email"
            body={<a className="hover:text-terra-500" href={`mailto:${business.email}`}>{business.email}</a>}
          />
          <div className="rounded-3xl border border-coffee-100 bg-cream-50 p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terra-500">
              <FiClock /> Opening hours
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
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=39.27%2C-6.745%2C39.29%2C-6.735&layer=mapnik"
              className="h-64 w-full"
              loading="lazy"
            />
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
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-coffee-600 text-cream-50">
        <Icon />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-coffee-400">{title}</div>
        <div className="mt-0.5 text-coffee-700">{body}</div>
      </div>
    </div>
  );
}
