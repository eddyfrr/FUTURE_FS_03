import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { gallery } from '../data/site.js';

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section className="container-x py-16 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">Gallery</span>
        <h1 className="heading mt-3">A look around.</h1>
        <p className="subheading mt-4">Morning light, weekend energy, and the things we make every day.</p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {gallery.map((src, i) => (
          <motion.button
            type="button"
            key={src}
            onClick={() => setActive(src)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
            className={`group relative overflow-hidden rounded-2xl ${i % 5 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-coffee-700/0 transition group-hover:bg-coffee-700/15" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-coffee-800/85 p-6 backdrop-blur-sm"
          >
            <button
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-cream-50/10 text-cream-50 transition hover:bg-cream-50/20"
              aria-label="Close"
            >
              <FiX />
            </button>
            <motion.img
              key={active}
              src={active}
              alt=""
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
