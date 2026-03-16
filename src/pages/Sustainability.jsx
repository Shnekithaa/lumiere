import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const pillars = [
  { title: 'Carbon Neutral', stat: '100%', desc: 'Our entire supply chain — from raw material sourcing to last-mile delivery — achieved carbon-neutral certification in 2022.' },
  { title: 'Water Saved', stat: '4.2M L', desc: 'Through closed-loop dyeing and waterless finishing processes, we have saved over 4.2 million litres of water since inception.' },
  { title: 'Waste Diverted', stat: '98%', desc: 'Less than 2% of our production waste reaches landfill. Fabric offcuts are repurposed into accessories and packaging.' },
  { title: 'Fair Wages', stat: '100%', desc: 'Every artisan and worker across our supply chain earns a verified living wage, audited annually by independent bodies.' },
];

const initiatives = [
  { title: 'Organic & Regenerative Fibers', desc: 'We source exclusively from GOTS-certified and regenerative farms, ensuring our raw materials heal the soil rather than depleting it.' },
  { title: 'Plastic-Free Packaging', desc: 'All LUMIÈRE packaging is crafted from recycled paper, compostable plant-based films, and reusable cotton dust bags.' },
  { title: 'Garment Longevity Program', desc: 'We offer complimentary repairs and alterations for life, because the most sustainable garment is one you keep wearing.' },
  { title: 'Transparent Supply Chain', desc: 'Every piece comes with a digital passport tracing its journey from fiber to finished garment — full transparency, no exceptions.' },
];

export default function Sustainability() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80)', filter: 'brightness(0.45)' }} />
        <div className="absolute inset-0 bg-charcoal/20" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-white/80 text-xs tracking-[0.5em] uppercase mb-4">Our Commitment</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }} className="font-serif text-white text-5xl md:text-7xl drop-shadow-lg">Sustainability</motion.h1>
          <motion.div initial={{ width: 0 }} animate={{ width: 80 }} transition={{ delay: 1, duration: 0.8 }} className="h-px bg-teal-light mt-6" />
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-20 md:py-28 text-center">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-serif text-charcoal text-3xl md:text-5xl leading-tight mb-8">
          Luxury That Honors the Earth
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-charcoal-light text-base md:text-lg font-light leading-relaxed">
          True luxury cannot come at the expense of our planet. At LUMIÈRE, sustainability is woven into every decision — from the fibers we choose to the energy that powers our ateliers.
        </motion.p>
      </section>

      {/* Stats */}
      <section className="bg-charcoal py-20 md:py-28 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {pillars.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * i }} className="text-center">
              <p className="font-serif text-teal-light text-4xl md:text-5xl mb-2">{p.stat}</p>
              <h3 className="text-cream text-sm tracking-[0.2em] uppercase mb-3">{p.title}</h3>
              <p className="text-cream/50 text-sm font-light leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Initiatives */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20 py-20 md:py-28">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">In Action</p>
          <h2 className="font-serif text-charcoal text-3xl md:text-5xl">Our Initiatives</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {initiatives.map((init, i) => (
            <motion.div key={init.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * i }} className="border-l-2 border-teal/30 pl-6">
              <h3 className="font-serif text-charcoal text-xl mb-2">{init.title}</h3>
              <p className="text-charcoal-light text-sm font-light leading-relaxed">{init.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream-light py-20 md:py-28 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-serif text-charcoal text-3xl md:text-4xl mb-4">Join the Movement</h2>
          <p className="text-charcoal-light text-sm font-light mb-8 max-w-md mx-auto">Every LUMIÈRE purchase supports ethical fashion. Shop with purpose.</p>
          <Link to="/#collections" className="clickable inline-block px-10 py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400">Shop Consciously</Link>
        </motion.div>
      </section>
    </div>
  );
}
