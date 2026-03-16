import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../components/ProductGrid';

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL'];

const productDetails = {
  1: {
    description: 'A luxuriously lightweight silk blouse with an artful draped neckline. The fluid silhouette skims the body beautifully, making it perfect for both day and evening wear.',
    material: '100% Mulberry Silk',
    care: 'Dry clean only',
    fit: 'Relaxed fit — we recommend taking your usual size',
    madeIn: 'Italy',
    colors: ['#FAF7F2', '#2D2D2D', '#0D7377'],
  },
  2: {
    description: 'Impeccably tailored from premium virgin wool, this coat features a clean, architectural silhouette and horn buttons. Fully lined in silk for unmatched comfort.',
    material: '100% Virgin Wool, Silk Lining',
    care: 'Professional dry clean',
    fit: 'Structured fit — consider sizing up for layering',
    madeIn: 'England',
    colors: ['#2D2D2D', '#4A4A4A', '#F0EBE3'],
  },
  3: {
    description: 'A midi-length skirt in the softest cashmere, with a high waist and gentle A-line shape. Understated luxury for everyday elegance.',
    material: '100% Mongolian Cashmere',
    care: 'Hand wash cold or dry clean',
    fit: 'True to size with elasticated waistband',
    madeIn: 'Scotland',
    colors: ['#F0EBE3', '#A8A29E', '#2D2D2D'],
  },
  4: {
    description: 'Wide-leg trousers in breathable linen with a flattering high rise. Perfectly balanced between structure and fluidity for warm-weather sophistication.',
    material: '100% European Linen',
    care: 'Machine wash cold, lay flat to dry',
    fit: 'Relaxed wide-leg — true to size',
    madeIn: 'France',
    colors: ['#FAF7F2', '#F0EBE3', '#A8A29E'],
  },
  5: {
    description: 'A breathtaking floor-length gown with hand-embroidered floral motifs. Over 200 hours of artisanal work go into each piece, creating a truly unique statement.',
    material: 'Silk Organza with Hand Embroidery',
    care: 'Professional specialist clean only',
    fit: 'Fitted bodice, flared skirt — consult size guide',
    madeIn: 'France',
    colors: ['#FAF7F2', '#0D7377'],
  },
  6: {
    description: 'A structured leather shoulder bag with clean geometric lines and hand-stitched details. Features an interior suede lining and gold-tone hardware.',
    material: 'Full-grain Calfskin Leather',
    care: 'Store in dust bag, avoid direct sunlight',
    fit: 'One size — 28cm × 22cm × 12cm',
    madeIn: 'Italy',
    colors: ['#2D2D2D', '#4A4A4A', '#F0EBE3'],
  },
};

export default function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  const details = productDetails[id] || productDetails[1];

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [sizeError, setSizeError] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6">
        <h1 className="font-serif text-charcoal text-4xl mb-4">Product Not Found</h1>
        <p className="text-warm-gray text-sm mb-8">The item you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="clickable px-8 py-3 border border-charcoal/20 text-charcoal text-xs tracking-[0.3em] uppercase hover:bg-charcoal hover:text-cream transition-all duration-400"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.category !== 'Accessories' && !selectedSize) {
      setSizeError('Please select a size before adding to bag.');
      return;
    }
    setSizeError('');
    onAddToCart({ ...product, size: selectedSize || 'One Size' });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-8">
        <nav className="flex gap-2 text-xs tracking-[0.15em] text-warm-gray">
          <Link to="/" className="clickable hover:text-teal transition-colors">Home</Link>
          <span>/</span>
          <Link to="/#products" className="clickable hover:text-teal transition-colors">New Arrivals</Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Product image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-3/4 overflow-hidden rounded-sm bg-cream-dark">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Product info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <p className="text-teal text-[10px] tracking-[0.3em] uppercase">{product.category}</p>
            <h1 className="font-serif text-charcoal text-3xl md:text-5xl mt-2">{product.name}</h1>
            <p className="text-charcoal-light text-2xl mt-3 font-light">{product.price}</p>

            <p className="text-charcoal-light text-sm leading-relaxed font-light mt-6">
              {details.description}
            </p>

            {/* Color selector */}
            <div className="mt-8">
              <p className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-3">Color</p>
              <div className="flex gap-3">
                {details.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`clickable w-8 h-8 rounded-full border-2 transition-all duration-300 ${
                      selectedColor === i ? 'border-teal scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Color option ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            {product.category !== 'Accessories' && (
              <div className="mt-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-warm-gray">Size</p>
                  <Link to="/size-guide" className="clickable text-[10px] tracking-[0.2em] text-teal hover:text-teal-dark transition-colors">
                    Size Guide
                  </Link>
                </div>
                <div className="flex gap-2">
                  {sizeOptions.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError('');
                      }}
                      className={`clickable w-12 h-12 flex items-center justify-center text-xs tracking-[0.15em] border transition-all duration-300 ${
                        selectedSize === size
                          ? 'border-teal bg-teal text-cream'
                          : 'border-charcoal/15 text-charcoal hover:border-teal'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-xs mt-2"
                  >
                    {sizeError}
                  </motion.p>
                )}
              </div>
            )}

            {/* Add to bag */}
            <div className="mt-10 space-y-3">
              <button
                onClick={handleAddToCart}
                className={`clickable w-full py-4 text-xs tracking-[0.3em] uppercase transition-all duration-400 ${
                  added
                    ? 'bg-teal-dark text-cream'
                    : 'bg-teal text-cream hover:bg-teal-dark'
                }`}
              >
                {added ? '✓ Added to Bag' : `Add to Bag — ${product.price}`}
              </button>
              <button
                onClick={() => navigate(-1)}
                className="clickable w-full py-3 border border-charcoal/15 text-charcoal text-xs tracking-[0.25em] uppercase hover:border-teal hover:text-teal transition-all duration-300"
              >
                Back
              </button>
            </div>

            {/* Specifications */}
            <div className="mt-12 border-t border-cream-dark pt-8 space-y-4">
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-4">Details & Care</h3>
              {[
                ['Material', details.material],
                ['Care', details.care],
                ['Fit', details.fit],
                ['Made In', details.madeIn],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between items-start border-b border-cream-dark pb-3">
                  <span className="text-charcoal text-xs tracking-[0.15em] uppercase">{label}</span>
                  <span className="text-charcoal-light text-sm font-light text-right max-w-[60%]">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
