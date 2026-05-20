import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { values, business } from '../data/site.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function About() {
  usePageMeta({
    title: 'About',
    description: 'Mlima Café started as a roastery in 2022 and grew into a neighbourhood spot in Masaki. Beans from Mbeya and Kilimanjaro, roasted on Mondays.',
  });
  return (
    <>
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <span className="eyebrow">Our story</span>
            <h1 className="heading mt-3">A neighbourhood café, built slowly.</h1>
            <p className="mt-6 text-lg leading-relaxed text-coffee-500">
              Mlima started in 2022 as a roastery in a converted garage. We didn't plan to open a café — but our weekend
              tastings kept getting busier, so we found a quiet building on Haile Selassie Road, scrubbed it clean, and
              started baking.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-coffee-500">
              Today, we work with farmers in Mbeya and on the slopes of Kilimanjaro, roast every Monday morning, and
              keep the kitchen small enough to know every plate. We close one Sunday a quarter to clean up, train
              together, and try new things.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu" className="btn-primary">See the menu</Link>
              <Link to="/contact" className="btn-outline">Visit us</Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1572119865084-43c285814d63?auto=format&fit=crop&w=1200&q=80"
              alt="A barista pulling an espresso shot"
              className="aspect-[4/5] w-full rounded-3xl object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-coffee-700 px-5 py-4 text-cream-50 shadow-xl md:block">
              <div className="font-display text-3xl font-medium leading-none">2022</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-cream-200">Roasting since</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-cream-100 py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Principles</span>
            <h2 className="heading mt-3">What we hold onto.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-coffee-100 bg-cream-50 p-7">
                <h3 className="font-display text-2xl font-medium text-coffee-700">{v.title}</h3>
                <p className="mt-3 text-coffee-500">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="rounded-3xl bg-coffee-700 px-8 py-14 text-cream-100 md:px-16">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <span className="eyebrow text-cream-200">Private events</span>
              <h2 className="mt-3 font-display text-3xl font-medium text-cream-50 md:text-4xl">
                Book the upstairs room.
              </h2>
              <p className="mt-3 text-cream-200/90">
                Seats 24. Available for small launches, tastings, and after-hours dinners.
              </p>
            </div>
            <div>
              <a href={`mailto:${business.email}`} className="btn-primary bg-cream-50 text-coffee-700 hover:bg-cream-100">
                Email us
              </a>
              <a href={business.socials.whatsapp} className="btn-outline ml-3 border-cream-50/40 text-cream-50 hover:bg-cream-50 hover:text-coffee-700">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
