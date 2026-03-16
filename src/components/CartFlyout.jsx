import { motion, AnimatePresence } from 'framer-motion';

export default function CartFlyout({ isOpen, onClose, items, onRemoveItem, onUpdateQuantity, onCheckout }) {
  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[€,]/g, ''));
    return sum + price * item.quantity;
  }, 0);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-charcoal/30"
            onClick={onClose}
          />

          {/* Fly-out panel — glassmorphism */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md glass shadow-2xl"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 md:p-8 border-b border-warm-gray/20">
                <div>
                  <h3 className="font-serif text-charcoal text-2xl">Your Bag</h3>
                  <p className="text-warm-gray text-xs tracking-[0.2em] mt-1">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="clickable text-charcoal hover:text-teal transition-colors duration-300"
                  aria-label="Close cart"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                <AnimatePresence>
                  {items.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-16"
                    >
                      <p className="text-warm-gray text-sm">Your bag is empty</p>
                      <p className="font-serif text-charcoal text-lg mt-2">
                        Discover something beautiful
                      </p>
                    </motion.div>
                  ) : (
                    items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4"
                      >
                        <div className="w-20 h-24 shrink-0 overflow-hidden rounded-sm bg-cream-dark">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-warm-gray text-[9px] tracking-[0.3em] uppercase">
                              {item.category}
                            </p>
                            <h4 className="font-serif text-charcoal text-sm mt-0.5">{item.name}</h4>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-charcoal text-sm font-light">{item.price}</p>
                            <div className="flex items-center gap-3">
                              {/* Quantity controls */}
                              <div className="flex items-center border border-charcoal/15 rounded-sm">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  className="clickable w-7 h-7 flex items-center justify-center text-charcoal/60 hover:text-teal text-sm transition-colors"
                                >
                                  −
                                </button>
                                <span className="w-7 h-7 flex items-center justify-center text-charcoal text-xs font-medium">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  className="clickable w-7 h-7 flex items-center justify-center text-charcoal/60 hover:text-teal text-sm transition-colors"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="clickable text-warm-gray hover:text-red-400 transition-colors"
                                aria-label="Remove item"
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="p-6 md:p-8 border-t border-warm-gray/20">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-charcoal text-sm tracking-widest uppercase">Total</span>
                    <span className="font-serif text-charcoal text-xl">
                      €{total.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                    </span>
                  </div>
                  <button
                    onClick={onCheckout}
                    className="clickable w-full py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400"
                  >
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={onClose}
                    className="clickable w-full py-3 mt-2 text-charcoal-light text-xs tracking-[0.2em] uppercase hover:text-teal transition-colors duration-300"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
