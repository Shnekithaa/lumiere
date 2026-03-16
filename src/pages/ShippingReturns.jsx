import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  {
    title: 'Shipping',
    items: [
      { q: 'Where do you ship?', a: 'We ship worldwide to over 80 countries. Delivery is available to all EU member states, the UK, USA, Canada, Japan, Australia, and select other regions.' },
      { q: 'How long does delivery take?', a: 'Standard shipping takes 5–7 business days. Express delivery (2–3 business days) is available at checkout. Orders within France typically arrive within 2 business days.' },
      { q: 'Is shipping free?', a: 'Complimentary shipping is offered on all orders over €500. For orders below this threshold, a flat rate of €25 applies.' },
      { q: 'Can I track my order?', a: 'Yes, you will receive a tracking number via email once your order has been dispatched. You can track your package in real-time via our carrier partner\'s portal.' },
    ],
  },
  {
    title: 'Returns',
    items: [
      { q: 'What is your return policy?', a: 'We accept returns within 30 days of delivery for unworn items in original packaging. Items must have all tags attached and be in resalable condition.' },
      { q: 'How do I initiate a return?', a: 'Contact our concierge team at returns@lumiere.com or call +33 1 42 00 00 00. We will provide a prepaid return label and instructions.' },
      { q: 'When will I receive my refund?', a: 'Refunds are processed within 5–7 business days after we receive and inspect the returned item. The refund will be credited to your original payment method.' },
      { q: 'Can I exchange an item?', a: 'Yes, exchanges are available for different sizes or colors, subject to availability. Contact our concierge team to arrange an exchange.' },
    ],
  },
];

function AccordionItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-charcoal/10">
      <button onClick={() => setOpen(!open)} className="clickable w-full flex items-center justify-between py-5 text-left">
        <span className="text-charcoal text-sm pr-4">{item.q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="text-teal text-lg shrink-0">+</motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <p className="text-charcoal-light text-sm font-light leading-relaxed pb-5">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShippingReturns() {
  return (
    <div className="bg-cream min-h-screen pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Help</p>
          <h1 className="font-serif text-charcoal text-4xl md:text-5xl">Shipping & Returns</h1>
        </motion.div>

        {sections.map((section) => (
          <motion.div key={section.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <h2 className="text-teal text-xs tracking-[0.4em] uppercase mb-6">{section.title}</h2>
            <div>
              {section.items.map((item, i) => (
                <AccordionItem key={i} item={item} />
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-12 p-8 bg-cream-light rounded-sm text-center">
          <p className="text-charcoal font-serif text-lg mb-2">Still have questions?</p>
          <p className="text-charcoal-light text-sm font-light">Contact our concierge at <span className="text-teal">help@lumiere.com</span> or call <span className="text-teal">+33 1 42 00 00 00</span></p>
        </motion.div>
      </div>
    </div>
  );
}
