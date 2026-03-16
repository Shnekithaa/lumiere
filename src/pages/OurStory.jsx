import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const milestones = [
  { year: '2019', title: 'The Beginning', text: 'LUMIÈRE was founded in a small Parisian atelier with a single vision: to create fashion that honors tradition while embracing modernity.' },
  { year: '2020', title: 'First Collection', text: 'Our debut "Ethereal Whites" collection launched to critical acclaim, featuring 24 hand-crafted pieces that sold out within days.' },
  { year: '2021', title: 'Atelier Expansion', text: 'We opened our flagship atelier on Rue du Faubourg Saint-Honoré, tripling our workshop capacity and welcoming master artisans from across Europe.' },
  { year: '2022', title: 'Sustainability Pledge', text: 'LUMIÈRE became the first luxury house to achieve carbon-neutral certification for our entire production chain, from raw materials to delivery.' },
  { year: '2024', title: 'Global Presence', text: 'With boutiques in Paris, Milan, Tokyo, and New York, LUMIÈRE now dresses discerning clients across four continents.' },
  { year: '2026', title: 'The Future', text: 'Our newest collection pushes boundaries with bio-fabricated silks and AI-assisted pattern design — luxury reimagined for a new era.' },
];

const values = [
  {
    title: 'Craftsmanship',
    desc: 'Every stitch is intentional. Our artisans bring decades of expertise to each piece, ensuring quality that endures.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D7377" strokeWidth="1.2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Sustainability',
    desc: 'From organic linens to recycled packaging, every decision reflects our commitment to the planet.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D7377" strokeWidth="1.2">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" /><circle cx="9" cy="9" r="1" fill="#0D7377" /><circle cx="15" cy="9" r="1" fill="#0D7377" />
      </svg>
    ),
  },
  {
    title: 'Timelessness',
    desc: 'We design beyond trends. Each LUMIÈRE piece is meant to be cherished for years, not seasons.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D7377" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

function TimelineItem({ milestone, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-8 md:gap-16 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:text-left`}
    >
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <span className="font-serif text-teal text-4xl md:text-5xl">{milestone.year}</span>
        <h3 className="font-serif text-charcoal text-xl md:text-2xl mt-2">{milestone.title}</h3>
        <p className="text-charcoal-light text-sm leading-relaxed font-light mt-3 max-w-sm">{milestone.text}</p>
      </div>
      {/* Center dot */}
      <div className="relative flex-shrink-0">
        <div className="w-4 h-4 rounded-full bg-teal" />
        <div className="absolute inset-0 w-4 h-4 rounded-full bg-teal/30 animate-ping" />
      </div>
      <div className="flex-1" />
    </motion.div>
  );
}

export default function OurStory() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const valuesRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: '-80px' });

  return (
    <div className="bg-cream">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[75vh] overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80)',
              filter: 'brightness(0.5)',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/30" />
        </motion.div>
        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 text-xs tracking-[0.5em] uppercase mb-4"
          >
            Since 2019
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-white text-5xl md:text-7xl lg:text-8xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
          >
            Our Story
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="h-px bg-teal-light mt-6"
          />
        </motion.div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-teal text-xs tracking-[0.4em] uppercase mb-4"
        >
          The Maison
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-serif text-charcoal text-3xl md:text-5xl leading-tight mb-8"
        >
          Born From a Belief That Luxury Should Be Felt, Not Flaunted
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-charcoal-light text-base md:text-lg leading-relaxed font-light max-w-2xl mx-auto"
        >
          LUMIÈRE was created for those who understand that the most powerful style statement is restraint. 
          Our founder, Éloise Moreau, left a decade-long career at a legacy fashion house to build something 
          different — a maison where every garment tells a story of artisanal mastery, ethical sourcing, 
          and quiet, unshakeable confidence.
        </motion.p>
      </section>

      {/* Two-image split */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pb-20 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-4/5 overflow-hidden rounded-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
              alt="LUMIÈRE atelier"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="aspect-4/5 overflow-hidden rounded-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80"
              alt="Craftsmanship detail"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="bg-cream-light py-20 md:py-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">What We Believe</p>
            <h2 className="font-serif text-charcoal text-3xl md:text-5xl">Our Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 40 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 * i, duration: 0.8 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-5">
                  {val.icon}
                </div>
                <h3 className="font-serif text-charcoal text-xl mb-3">{val.title}</h3>
                <p className="text-charcoal-light text-sm leading-relaxed font-light">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Milestones</p>
          <h2 className="font-serif text-charcoal text-3xl md:text-5xl">Our Journey</h2>
        </motion.div>

        <div className="space-y-16 md:space-y-20">
          {milestones.map((ms, i) => (
            <TimelineItem key={ms.year} milestone={ms} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-20 md:py-28 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-teal-light text-xs tracking-[0.4em] uppercase mb-4">Join the Maison</p>
          <h2 className="font-serif text-cream text-3xl md:text-5xl mb-8">Experience LUMIÈRE</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/#collections"
              className="clickable px-10 py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400"
            >
              Shop Collection
            </Link>
            <Link
              to="/request-access"
              className="clickable px-10 py-4 border border-cream/30 text-cream text-xs tracking-[0.3em] uppercase hover:bg-cream hover:text-charcoal transition-all duration-500"
            >
              Request Atelier Access
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
