import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Collections', href: '/#collections' },
  { label: 'New Arrivals', href: '/#products' },
  { label: 'Our Story', href: '/our-story', isRoute: true },
  { label: 'Atelier Access', href: '/request-access', isRoute: true },
  { label: 'Account', href: '/login', isRoute: true },
];

export default function Navigation({ cartCount, onCartToggle }) {
  const [isOpen, setIsOpen] = useState(false);

  const overlayVariants = {
    closed: { opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
    open: { opacity: 1, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
  };

  const linkVariants = {
    closed: { y: 80, opacity: 0 },
    open: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-5 flex items-center justify-between">
        {/* Backdrop blur strip */}
        <div className="absolute inset-0 bg-cream/70 backdrop-blur-md" />

        {/* Brand */}
        <Link to="/" className="relative z-10 font-serif text-2xl tracking-[0.25em] text-charcoal">
          LUMIÈRE
        </Link>

        {/* Right controls */}
        <div className="relative z-10 flex items-center gap-6">
          {/* Cart button */}
          <button
            onClick={onCartToggle}
            className="clickable relative text-charcoal hover:text-teal transition-colors duration-300"
            aria-label="Shopping cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-teal text-cream text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="clickable relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle navigation"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1.5px] bg-charcoal origin-center"
              transition={{ duration: 0.3 }}
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1.5px] bg-charcoal origin-center"
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </header>

      {/* Full-screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-charcoal flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-3">
              <p className="text-warm-gray text-xs tracking-[0.3em] uppercase mb-6">Navigation</p>
              {navLinks.map((link, i) => (
                <div key={link.label} className="overflow-hidden">
                  {link.isRoute ? (
                    <motion.div custom={i} variants={linkVariants} initial="closed" animate="open">
                      <Link
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className="clickable block font-serif text-cream text-4xl md:text-6xl tracking-wide hover:text-teal-light transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.a
                      href={link.href}
                      custom={i}
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                      onClick={() => setIsOpen(false)}
                      className="clickable block font-serif text-cream text-4xl md:text-6xl tracking-wide hover:text-teal-light transition-colors duration-300"
                    >
                      {link.label}
                    </motion.a>
                  )}
                </div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-12 flex gap-8 text-warm-gray text-xs tracking-[0.2em] uppercase"
              >
                <a href="#" className="clickable hover:text-cream transition-colors">Instagram</a>
                <a href="#" className="clickable hover:text-cream transition-colors">Pinterest</a>
                <a href="#" className="clickable hover:text-cream transition-colors">Twitter</a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
