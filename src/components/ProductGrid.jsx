import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Silk Draped Blouse',
    price: '€890',
    image: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80',
    category: 'Tops',
  },
  {
    id: 2,
    name: 'Tailored Wool Coat',
    price: '€2,450',
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&q=80',
    category: 'Outerwear',
  },
  {
    id: 3,
    name: 'Cashmere Midi Skirt',
    price: '€1,120',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80',
    category: 'Bottoms',
  },
  {
    id: 4,
    name: 'Linen Wide Trousers',
    price: '€780',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    category: 'Bottoms',
  },
  {
    id: 5,
    name: 'Embroidered Evening Gown',
    price: '€4,200',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80',
    category: 'Dresses',
  },
  {
    id: 6,
    name: 'Structured Leather Bag',
    price: '€1,650',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    category: 'Accessories',
  },
];

function ProductCard({ product, index, onAddToCart, onQuickView }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [isHovered, setIsHovered] = useState(false);

  // Asymmetrical offsets for visual interest
  const offsets = [0, 40, -20, 30, -10, 50];
  const topOffset = offsets[index % offsets.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ marginTop: topOffset }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div
        className="clickable relative overflow-hidden aspect-3/4 bg-cream-dark rounded-sm"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.05 : 1,
            y: isHovered ? -4 : 0,
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Quick view + Add to bag buttons */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => onQuickView(product)}
                className="clickable w-full py-3 border border-cream/70 text-cream text-[11px] tracking-[0.25em] uppercase bg-charcoal/30 backdrop-blur-sm hover:bg-cream hover:text-charcoal transition-all duration-400"
              >
                Quick View
              </button>
              <button
                onClick={() => onAddToCart(product)}
                className="clickable w-full py-3 bg-teal/90 backdrop-blur-sm text-cream text-[11px] tracking-[0.25em] uppercase hover:bg-teal transition-all duration-400"
              >
                Add to Bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product info */}
      <div className="mt-4 px-1">
        <p className="text-warm-gray text-[10px] tracking-[0.3em] uppercase">{product.category}</p>
        <h4 className="font-serif text-charcoal text-lg mt-1">{product.name}</h4>
        <p className="text-charcoal-light text-sm mt-1 font-light">{product.price}</p>
      </div>
    </motion.div>
  );
}

export { products };

export default function ProductGrid({ onAddToCart, onQuickView }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section id="products" ref={sectionRef} className="px-6 md:px-12 lg:px-20 py-24 md:py-36 bg-cream-light">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-20"
      >
        <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">New Season</p>
        <h2 className="font-serif text-charcoal text-4xl md:text-6xl tracking-wide">
          New Arrivals
        </h2>
      </motion.div>

      {/* 3-column asymmetrical grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-12 max-w-7xl mx-auto">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} onAddToCart={onAddToCart} onQuickView={onQuickView} />
        ))}
      </div>
    </section>
  );
}
