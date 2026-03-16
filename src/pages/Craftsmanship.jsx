import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

const techniques = [
  {
    title: 'Hand-Stitched Seams',
    desc: 'Every garment is finished with hand-stitched seams — a tradition requiring 8–12 hours per piece. The result is a drape and fit that machines simply cannot replicate.',
    image: 'https://images.unsplash.com/photo-1594938328870-9623159c8c99?w=800&q=80',
  },
  {
    title: 'Natural Dyeing',
    desc: 'We use botanical dyes derived from indigo, turmeric, and pomegranate rind, creating rich, living tones that develop character over time.',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80',
  },
  {
    title: 'Pattern Mastery',
    desc: 'Our master pattern-makers cut each piece from a single bolt of fabric, minimizing waste while achieving perfect alignment of weave and grain.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
  },
];

const materials = [
  { name: 'Mulberry Silk', origin: 'Como, Italy', detail: 'Charmeuse weave, 22 momme weight' },
  { name: 'Cashmere', origin: 'Inner Mongolia', detail: 'Grade A, 15.5 micron fiber' },
  { name: 'Organic Linen', origin: 'Normandy, France', detail: 'GOTS-certified, enzyme-washed' },
  { name: 'Merino Wool', origin: 'New Zealand', detail: 'Super 180s, milled in Biella' },
];

export default function Craftsmanship() {
  const heroRef = useRef(null);

  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80)', filter: 'brightness(0.45)' }}
        />
        <div className="absolute inset-0 bg-charcoal/20" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-white/80 text-xs tracking-[0.5em] uppercase mb-4">The Atelier</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }} className="font-serif text-white text-5xl md:text-7xl drop-shadow-lg">Craftsmanship</motion.h1>
          <motion.div initial={{ width: 0 }} animate={{ width: 80 }} transition={{ delay: 1, duration: 0.8 }} className="h-px bg-teal-light mt-6" />
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-20 md:py-28 text-center">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-serif text-charcoal text-3xl md:text-5xl leading-tight mb-8">
          Where Hands Shape Heirlooms
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-charcoal-light text-base md:text-lg font-light leading-relaxed">
          At LUMIÈRE, craftsmanship is not a marketing term — it is our founding principle. Every garment passes through the hands of artisans who have dedicated their lives to mastering a single discipline. No shortcuts. No compromises. Only excellence.
        </motion.p>
      </section>

      {/* Techniques */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pb-20 md:pb-32">
        <div className="space-y-24">
          {techniques.map((t, i) => {
            const isReversed = i % 2 !== 0;
            return (
              <motion.div key={t.title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${isReversed ? 'md:direction-rtl' : ''}`}>
                <div className={`${isReversed ? 'md:order-2' : ''}`}>
                  <div className="aspect-4/5 overflow-hidden rounded-sm">
                    <img src={t.image} alt={t.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
                <div className={`${isReversed ? 'md:order-1' : ''}`}>
                  <span className="text-teal text-xs tracking-[0.4em] uppercase">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-charcoal text-2xl md:text-4xl mt-2 mb-4">{t.title}</h3>
                  <p className="text-charcoal-light text-sm md:text-base font-light leading-relaxed">{t.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Materials */}
      <section className="bg-charcoal py-20 md:py-28 px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-teal-light text-xs tracking-[0.4em] uppercase mb-3">Sourced With Intent</p>
            <h2 className="font-serif text-cream text-3xl md:text-5xl">Our Materials</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {materials.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * i }} className="border border-cream/10 p-8 rounded-sm">
                <h3 className="font-serif text-cream text-xl mb-1">{m.name}</h3>
                <p className="text-teal-light text-xs tracking-widest uppercase mb-3">{m.origin}</p>
                <p className="text-cream/60 text-sm font-light">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-serif text-charcoal text-3xl md:text-4xl mb-6">Experience the Difference</h2>
          <Link to="/#collections" className="clickable inline-block px-10 py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400">Shop Collection</Link>
        </motion.div>
      </section>
    </div>
  );
}
