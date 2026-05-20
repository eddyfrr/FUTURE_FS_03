import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiMapPin, FiStar } from 'react-icons/fi';
import { business, featured, heroImage, testimonials, values, getOpenStatus } from '../data/site.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function Home() {
  usePageMeta({
    title: 'Home',
    description: `${business.name} — slow-brewed single-origin coffee, all-day brunch and Friday acoustic nights in Masaki, Dar es Salaam.`,
  });
  return (
    <>
      <Hero />
      <Featured />
      <Values />
      <Testimonials />
      <VisitCTA />
    </>
  );
}

function Hero() {
  const status = getOpenStatus();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-800/70 via-coffee-700/45 to-cream-50" />
      </div>

      <div className="container-x flex min-h-[92vh] flex-col justify-center pb-24 pt-24 text-cream-50">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cream-50/30 bg-cream-50/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] backdrop-blur">
            <FiMapPin /> Masaki, Dar es Salaam
          </span>
          <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.05] md:text-7xl">
            A quiet corner for <span className="italic text-cream-200">good coffee</span> and slow mornings.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100 md:text-xl">
            {business.tagline}. Open seven days a week.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/menu" className="btn-primary bg-cream-50 text-coffee-700 hover:bg-cream-100">
              See the menu <FiArrowRight />
            </Link>
            <Link to="/contact" className="btn-outline border-cream-50/40 text-cream-50 hover:bg-cream-50 hover:text-coffee-700">
              Reserve a table
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-100/90">
            <span className="inline-flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]' : 'bg-terra-400'}`} aria-hidden="true" />
              <FiClock aria-hidden="true" /> {status.label}
            </span>
            <span className="inline-flex items-center gap-2"><FiStar aria-hidden="true" /> 4.8 · Google reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="max-w-2xl">
        <span className="eyebrow">What we do</span>
        <h2 className="heading mt-3">Three things, done well.</h2>
        <p className="subheading mt-4">
          We keep the menu small on purpose. Coffee we roast ourselves, brunch from suppliers we know, and a room you can stay in.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {featured.map((f, i) => (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card-soft group overflow-hidden"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={f.image}
                alt={f.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl font-medium text-coffee-700">{f.title}</h3>
              <p className="mt-3 text-coffee-500">{f.body}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-coffee-600 py-24 text-cream-100 md:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow text-cream-200">What we believe</span>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-cream-50 md:text-5xl">
            The boring things matter most.
          </h2>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title}>
              <div className="font-display text-5xl font-medium text-cream-300/70">0{i + 1}</div>
              <h3 className="mt-3 font-display text-2xl font-medium text-cream-50">{v.title}</h3>
              <p className="mt-2 text-cream-200/90">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="max-w-2xl">
        <span className="eyebrow">Guests</span>
        <h2 className="heading mt-3">Words from regulars.</h2>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="card-soft p-6">
            <FiStar className="text-terra-500" />
            <blockquote className="mt-4 font-display text-lg leading-relaxed text-coffee-700">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 text-sm">
              <div className="font-medium text-coffee-700">{t.name}</div>
              <div className="text-coffee-400">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function VisitCTA() {
  return (
    <section className="container-x pb-8">
      <div className="card-soft relative overflow-hidden bg-cream-100 px-8 py-16 md:px-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <span className="eyebrow">Drop by</span>
            <h2 className="heading mt-3">Five minutes from the peninsula.</h2>
            <p className="subheading mt-4">{business.address}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Reserve a table</Link>
              <a href={business.socials.whatsapp} className="btn-outline">WhatsApp us</a>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-coffee-600">
            {business.hours.map((h) => (
              <li key={h.day} className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{h.day}</span>
                <span className="flex-1 price-dots h-3" />
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
