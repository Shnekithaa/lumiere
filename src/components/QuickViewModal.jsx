import { motion, AnimatePresence } from 'framer-motion';

export default function QuickViewModal({ product, isOpen, onClose, onAddToCart, onViewFull }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="glass pointer-events-auto w-full max-w-3xl rounded-sm shadow-2xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="aspect-square md:aspect-auto bg-cream-dark overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-teal text-[10px] tracking-[0.3em] uppercase">
                      {product.category}
                    </p>
                    <h2 className="font-serif text-charcoal text-2xl md:text-3xl mt-2">
                      {product.name}
                    </h2>
                    <p className="text-charcoal-light text-xl mt-3 font-light">{product.price}</p>

                    <div className="mt-6 space-y-3">
                      <p className="text-charcoal-light text-sm leading-relaxed font-light">
                        Crafted from the finest materials, this piece embodies the essence of modern luxury.
                        Each detail is meticulously considered to ensure timeless elegance.
                      </p>
                      <div className="flex gap-6 text-[10px] tracking-[0.2em] uppercase text-warm-gray mt-4">
                        <span>Free Shipping</span>
                        <span>•</span>
                        <span>Easy Returns</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        onClose();
                      }}
                      className="clickable w-full py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400"
                    >
                      Add to Bag — {product.price}
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        onViewFull(product.id);
                      }}
                      className="clickable w-full py-3 border border-charcoal/20 text-charcoal text-xs tracking-[0.25em] uppercase hover:border-teal hover:text-teal transition-all duration-300"
                    >
                      View Full Details
                    </button>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={onClose}
                    className="clickable absolute top-4 right-4 md:top-6 md:right-6 text-charcoal/50 hover:text-charcoal transition-colors"
                    aria-label="Close"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
