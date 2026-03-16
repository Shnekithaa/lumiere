import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export default function EditorialBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative h-[70vh] overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[20%] -bottom-[20%]"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-charcoal/50" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-cream/60 text-xs tracking-[0.5em] uppercase mb-4"
        >
          Limited Edition
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 50, letterSpacing: '0em' }}
          animate={isInView ? { opacity: 1, y: 0, letterSpacing: '0.15em' } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-cream text-4xl md:text-7xl lg:text-8xl"
        >
          Atelier Exclusives
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: 80 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="h-px bg-teal-light mt-6 mb-6"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-cream/70 text-sm md:text-base max-w-md font-light leading-relaxed"
        >
          Hand-crafted pieces available exclusively through our maison. Each creation is numbered and unique.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Link
            to="/request-access"
            className="clickable inline-block mt-8 px-10 py-4 border border-cream/40 text-cream text-xs tracking-[0.3em] uppercase hover:bg-cream hover:text-charcoal transition-all duration-500"
          >
            Request Access
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
