import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const headlineWords = ['The', 'Art', 'of', 'Refined', 'Elegance'];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.4 },
    },
  };

  const wordVariants = {
    hidden: { y: 120, opacity: 0, rotateX: 40 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">
      {/* Parallax background image */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80)',
            filter: 'brightness(0.7) contrast(1.05) saturate(1.1)',
          }}
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-charcoal/50 via-transparent to-charcoal/60" />
        {/* Bottom fade to cream for seamless transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-cream to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white text-xs md:text-sm tracking-[0.4em] uppercase mb-6"
        >
          Autumn/Winter 2026 Collection
        </motion.p>

        {/* Main headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-serif text-white text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] perspective-[1000px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
        >
          {headlineWords.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
              <motion.span variants={wordVariants} className="inline-block">
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* CTA */}
        <motion.a
          href="#collections"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="clickable mt-10 px-10 py-4 border-2 border-white/70 text-white text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-charcoal transition-all duration-500 font-medium"
        >
          Explore Collection
        </motion.a>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/70 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-8 bg-white/60"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
