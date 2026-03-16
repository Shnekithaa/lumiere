import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';

const benefits = [
  { title: 'Priority Access', desc: 'Be the first to explore new collections before public release.' },
  { title: 'Private Fittings', desc: 'Schedule one-on-one sessions with our master tailors in any flagship atelier.' },
  { title: 'Bespoke Commissions', desc: 'Collaborate with our design team on custom, one-of-a-kind pieces.' },
  { title: 'Exclusive Events', desc: 'Invitations to runway previews, private dinners, and artisan workshops.' },
];

export default function RequestAccess() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const heroRef = useRef(null);
  const formRef = useRef(null);
  const formInView = useInView(formRef, { once: true, margin: '-60px' });
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email';
    if (!form.interest) e.interest = 'Please select an area of interest';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1800);
  };

  const inputClass = (field) =>
    `w-full px-0 py-3 bg-transparent border-b ${
      errors[field] ? 'border-red-400' : 'border-charcoal/20 focus:border-teal'
    } text-charcoal text-sm outline-none transition-colors duration-300 placeholder:text-charcoal/30`;

  return (
    <div className="bg-cream">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[65vh] overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80)',
              filter: 'brightness(0.45)',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/20" />
        </motion.div>
        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 text-xs tracking-[0.5em] uppercase mb-4"
          >
            By Invitation Only
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-white text-4xl md:text-7xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
          >
            Atelier Access
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="h-px bg-teal-light mt-6"
          />
        </motion.div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-20 md:py-28 text-center">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-teal text-xs tracking-[0.4em] uppercase mb-4"
        >
          Exclusive
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-charcoal text-3xl md:text-5xl leading-tight mb-8"
        >
          A Private World of Luxury
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-charcoal-light text-base md:text-lg font-light leading-relaxed"
        >
          The LUMIÈRE Atelier is reserved for our most discerning patrons — a space where style is not purchased but co-created. 
          Submit your request below, and our concierge team will personally review your application within 48 hours.
        </motion.p>
      </section>

      {/* Benefits */}
      <section className="bg-cream-light py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.7 }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-teal font-serif text-lg">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-serif text-charcoal text-lg mb-2">{b.title}</h3>
              <p className="text-charcoal-light text-sm font-light leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Form Section */}
      <section ref={formRef} className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — image + quote */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-3/4 overflow-hidden rounded-sm mb-8">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                alt="Atelier interior"
                className="w-full h-full object-cover"
              />
            </div>
            <blockquote className="border-l-2 border-teal pl-6">
              <p className="text-charcoal font-serif text-lg italic leading-relaxed">
                "Luxury is not about what you wear, but how it was made — with intention, with care, with light."
              </p>
              <footer className="text-charcoal-light text-xs tracking-widest uppercase mt-3">– Éloise Moreau, Founder</footer>
            </blockquote>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D7377" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-charcoal text-2xl mb-3">Request Received</h3>
                  <p className="text-charcoal-light text-sm font-light leading-relaxed max-w-sm mb-8">
                    Thank you, {form.name.split(' ')[0]}. Our concierge team will reach out within 48 hours to discuss your access.
                  </p>
                  <Link
                    to="/"
                    className="clickable text-teal text-xs tracking-[0.3em] uppercase border-b border-teal/30 pb-1 hover:border-teal transition-colors"
                  >
                    Return Home
                  </Link>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <h3 className="font-serif text-charcoal text-2xl md:text-3xl mb-2">Request Access</h3>
                    <p className="text-charcoal-light text-sm font-light">All fields marked * are required</p>
                  </div>

                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name *"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address *"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number (Optional)"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass('phone')}
                    />
                  </div>

                  <div>
                    <select
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className={`${inputClass('interest')} ${!form.interest ? 'text-charcoal/30' : ''} cursor-pointer appearance-none`}
                    >
                      <option value="" disabled>Area of Interest *</option>
                      <option value="bespoke">Bespoke Commissions</option>
                      <option value="private-shopping">Private Shopping</option>
                      <option value="events">Exclusive Events</option>
                      <option value="corporate">Corporate Gifting</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.interest && <p className="text-red-400 text-xs mt-1">{errors.interest}</p>}
                  </div>

                  <div>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tell us about yourself (Optional)"
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass('message')} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="clickable w-full py-4 bg-charcoal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal transition-colors duration-500 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="40 20" /></svg>
                        Submitting…
                      </span>
                    ) : (
                      'Submit Request'
                    )}
                  </button>

                  <p className="text-charcoal-light text-xs text-center font-light">
                    By submitting, you agree to LUMIÈRE's{' '}
                    <span className="underline cursor-pointer">Privacy Policy</span>.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
