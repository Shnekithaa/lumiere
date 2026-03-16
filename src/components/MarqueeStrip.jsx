import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function MarqueeStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);

  const words = [
    'Elegance',
    '✦',
    'Craftsmanship',
    '✦',
    'Luxury',
    '✦',
    'Timeless',
    '✦',
    'Artisan',
    '✦',
    'Heritage',
    '✦',
  ];

  return (
    <section ref={ref} className="py-10 md:py-14 overflow-hidden border-y border-cream-dark bg-cream">
      <motion.div style={{ x }} className="flex whitespace-nowrap gap-8">
        {[...words, ...words, ...words].map((word, i) => (
          <span
            key={i}
            className={`font-serif ${
              word === '✦'
                ? 'text-teal text-lg md:text-2xl'
                : 'text-charcoal/40 text-3xl md:text-5xl lg:text-6xl tracking-wide'
            }`}
          >
            {word}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
