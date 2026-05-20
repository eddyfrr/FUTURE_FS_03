import { motion } from 'framer-motion';
import { menuSections } from '../data/site.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function Menu() {
  usePageMeta({
    title: 'Menu',
    description: 'Espresso bar, all-day brunch, kitchen plates and pastries. Mlima Café — Masaki, Dar es Salaam.',
  });
  return (
    <section className="container-x py-16 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">Menu</span>
        <h1 className="heading mt-3">Small, seasonal, always fresh.</h1>
        <p className="subheading mt-4">
          Prices are in Tanzanian shillings and include VAT. We can adjust most dishes for dietary needs — just ask.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {menuSections.map((section, i) => (
          <motion.div
            key={section.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="card-soft p-7"
          >
            <h2 className="font-display text-3xl font-medium text-coffee-700">{section.name}</h2>
            <ul className="mt-6 space-y-5">
              {section.items.map((item) => (
                <li key={item.name} className="flex items-baseline gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-medium text-coffee-700">{item.name}</span>
                      <span className="price-dots h-3 flex-1" />
                      <span className="font-medium text-coffee-700">{item.price}</span>
                    </div>
                    {item.desc && <div className="mt-1 text-sm text-coffee-400">{item.desc}</div>}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <p className="mt-12 text-center text-xs text-coffee-400">
        Allergens · We use nuts, dairy, gluten and eggs in this kitchen. Please tell us about allergies before you order.
      </p>
    </section>
  );
}
