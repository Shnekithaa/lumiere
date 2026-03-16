import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const collections = [
  {
    id: 1,
    title: 'Ethereal Whites',
    subtitle: 'Linen & Silk',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    title: 'Midnight',
    subtitle: 'Evening Wear',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    title: 'Accessories',
    subtitle: 'Curated Details',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    title: 'Resort',
    subtitle: 'Spring Preview',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 5,
    title: 'Essentials',
    subtitle: 'Timeless Basics',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    span: 'col-span-2 row-span-1',
  },
];

function BentoCard({ collection, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`clickable group relative overflow-hidden rounded-sm ${collection.span}`}
    >
      {/* Image with hover zoom */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${collection.image})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-6 md:p-8">
        <motion.p
          className="text-cream/60 text-[10px] tracking-[0.3em] uppercase mb-1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 + index * 0.1 }}
        >
          {collection.subtitle}
        </motion.p>
        <h3 className="font-serif text-cream text-xl md:text-3xl tracking-wide">
          {collection.title}
        </h3>
        <motion.div
          className="mt-3 overflow-hidden"
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
        >
          <div className="h-px bg-cream/50 w-full" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function BentoGrid() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section id="collections" ref={sectionRef} className="px-6 md:px-12 lg:px-20 py-24 md:py-36">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-16"
      >
        <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Curated For You</p>
        <h2 className="font-serif text-charcoal text-4xl md:text-6xl tracking-wide">
          Featured Collections
        </h2>
      </motion.div>

      {/* Bento grid */}
      <div className="grid grid-cols-3 auto-rows-[250px] md:auto-rows-[300px] gap-3 md:gap-4 max-w-7xl mx-auto">
        {collections.map((collection, i) => (
          <BentoCard key={collection.id} collection={collection} index={i} />
        ))}
      </div>
    </section>
  );
}
