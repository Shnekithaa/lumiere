import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) return setErrors(v);
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1500);
  };

  const inputClass = (field) =>
    `w-full px-0 py-3 bg-transparent border-b ${errors[field] ? 'border-red-400' : 'border-charcoal/20 focus:border-teal'} text-charcoal text-sm outline-none transition-colors duration-300 placeholder:text-charcoal/30`;

  return (
    <div className="bg-cream min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Get In Touch</p>
          <h1 className="font-serif text-charcoal text-4xl md:text-5xl">Contact Us</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-10">
            <div>
              <h3 className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Visit Our Atelier</h3>
              <p className="text-charcoal text-sm font-light leading-relaxed">24 Rue du Faubourg Saint-Honoré<br />75008 Paris, France</p>
            </div>
            <div>
              <h3 className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Hours</h3>
              <p className="text-charcoal text-sm font-light leading-relaxed">Monday – Saturday: 10:00 – 19:00<br />Sunday: By appointment only</p>
            </div>
            <div>
              <h3 className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Reach Us</h3>
              <p className="text-charcoal text-sm font-light leading-relaxed">
                Email: <span className="text-teal">hello@lumiere.com</span><br />
                Phone: +33 1 42 00 00 00
              </p>
            </div>
            <div>
              <h3 className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Specific Inquiries</h3>
              <p className="text-charcoal text-sm font-light leading-relaxed">
                Press: <span className="text-teal">press@lumiere.com</span><br />
                Careers: <span className="text-teal">careers@lumiere.com</span><br />
                Returns: <span className="text-teal">returns@lumiere.com</span>
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D7377" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <h3 className="font-serif text-charcoal text-2xl mb-2">Message Sent</h3>
                  <p className="text-charcoal-light text-sm font-light">We'll respond within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <input type="text" name="name" placeholder="Your Name *" value={form.name} onChange={handleChange} className={inputClass('name')} />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <input type="email" name="email" placeholder="Email Address *" value={form.email} onChange={handleChange} className={inputClass('email')} />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <input type="text" name="subject" placeholder="Subject (Optional)" value={form.subject} onChange={handleChange} className={inputClass('subject')} />
                  </div>
                  <div>
                    <textarea name="message" rows={5} placeholder="Your Message *" value={form.message} onChange={handleChange} className={`${inputClass('message')} resize-none`} />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button type="submit" disabled={submitting} className="clickable w-full py-4 bg-charcoal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal transition-colors duration-500 disabled:opacity-50 rounded-sm">
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
