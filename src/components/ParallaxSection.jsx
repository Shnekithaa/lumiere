import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export default function ParallaxSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  return (
    <section ref={ref} id="about" className="relative py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div style={{ y: imageY }} className="relative">
            <div className="relative overflow-hidden aspect-4/5 rounded-sm">
              <motion.img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80"
                alt="Luxury fashion editorial"
                className="w-full h-full object-cover"
                initial={{ scale: 1.2 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            {/* Floating accent box */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -right-6 w-32 h-32 md:w-48 md:h-48 bg-teal/10 backdrop-blur-sm flex items-center justify-center"
            >
              <p className="font-serif text-teal text-3xl md:text-5xl italic">Est. 2019</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div style={{ y: textY }} className="lg:pl-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-teal text-xs tracking-[0.4em] uppercase mb-4"
            >
              Our Philosophy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-charcoal text-3xl md:text-5xl leading-tight mb-8"
            >
              Where Craftsmanship Meets Contemporary Vision
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-charcoal-light text-base md:text-lg leading-relaxed mb-6 font-light"
            >
              LUMIÈRE is born from the belief that true luxury lies in the details—the weight of a fabric, the precision of a stitch, the quiet confidence of a perfect silhouette.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-charcoal-light text-base md:text-lg leading-relaxed mb-10 font-light"
            >
              Each piece in our collection is thoughtfully designed and ethically crafted, using only the finest materials sourced from artisan workshops across Europe.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link
                to="/our-story"
                className="clickable inline-block px-8 py-3 border border-teal text-teal text-xs tracking-[0.25em] uppercase hover:bg-teal hover:text-cream transition-all duration-500"
              >
                Discover Our Story
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
