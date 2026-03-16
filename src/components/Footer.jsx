import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', href: '/#products' },
    { label: 'Collections', href: '/#collections' },
    { label: 'Accessories', href: '/#collections' },
    { label: 'Sale', href: '/#products' },
  ],
  About: [
    { label: 'Our Story', href: '/our-story', isRoute: true },
    { label: 'Craftsmanship', href: '/craftsmanship', isRoute: true },
    { label: 'Sustainability', href: '/sustainability', isRoute: true },
    { label: 'Press', href: '/press', isRoute: true },
  ],
  Help: [
    { label: 'Shipping & Returns', href: '/shipping-returns', isRoute: true },
    { label: 'Size Guide', href: '/size-guide', isRoute: true },
    { label: 'Care Instructions', href: '/care-instructions', isRoute: true },
    { label: 'Contact', href: '/contact', isRoute: true },
  ],
};

function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const validate = (value) => {
    if (!value.trim()) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate(email);
    if (err) {
      setStatus('error');
      setErrorMsg(err);
      return;
    }
    // Simulate API call
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <div className="mt-8">
      <p className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-3">Newsletter</p>
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder="Your email"
          className="clickable flex-1 bg-transparent border-b border-warm-gray/30 text-cream text-sm py-2 px-0 focus:outline-none focus:border-teal-light placeholder:text-warm-gray/50 transition-colors"
        />
        <button
          type="submit"
          className="clickable text-teal-light text-xs tracking-[0.2em] uppercase ml-4 hover:text-cream transition-colors"
        >
          Join
        </button>
      </form>
      <AnimatePresence mode="wait">
        {status === 'error' && (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-red-400 text-xs mt-2"
          >
            {errorMsg}
          </motion.p>
        )}
        {status === 'success' && (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-teal-light text-xs mt-2"
          >
            Thank you for subscribing!
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer ref={ref} id="contact" className="bg-charcoal text-cream pt-20 pb-8 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif text-3xl tracking-[0.2em] mb-4">LUMIÈRE</h3>
            <p className="text-warm-gray text-sm leading-relaxed max-w-xs font-light">
              Redefining luxury fashion through timeless elegance and conscious craftsmanship.
            </p>

            {/* Newsletter */}
            <Newsletter />
          </motion.div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * (i + 1), duration: 0.8 }}
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-5">
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.isRoute ? (
                      <Link
                        to={link.href}
                        className="clickable text-cream/70 text-sm font-light hover:text-teal-light transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="clickable text-cream/70 text-sm font-light hover:text-teal-light transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="border-t border-warm-gray/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-warm-gray/50 text-xs tracking-widest">
            © 2026 LUMIÈRE. All rights reserved.
          </p>
          <div className="flex gap-8">
            {['Instagram', 'Pinterest', 'Twitter'].map((social) => (
              <a
                key={social}
                href="#"
                className="clickable text-warm-gray/50 text-xs tracking-[0.15em] uppercase hover:text-teal-light transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
