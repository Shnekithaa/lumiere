import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const pressItems = [
  { outlet: 'Vogue', date: 'January 2026', title: '"LUMIÈRE Redefines Quiet Luxury for a New Generation"', link: '#' },
  { outlet: 'Financial Times', date: 'November 2025', title: '"The French Maison Betting on Sustainability Without Compromise"', link: '#' },
  { outlet: 'Harper\'s Bazaar', date: 'September 2025', title: '"10 Luxury Houses to Watch — LUMIÈRE Leads the Pack"', link: '#' },
  { outlet: 'Wallpaper*', date: 'June 2025', title: '"Inside LUMIÈRE\'s Parisian Atelier: Where Fashion Meets Architecture"', link: '#' },
  { outlet: 'Business of Fashion', date: 'March 2025', title: '"How LUMIÈRE Achieved Carbon Neutrality in Under Three Years"', link: '#' },
  { outlet: 'Elle', date: 'December 2024', title: '"The Ethereal Whites Collection That Sold Out in 72 Hours"', link: '#' },
];

export default function Press() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=1920&q=80)', filter: 'brightness(0.4)' }} />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-white/80 text-xs tracking-[0.5em] uppercase mb-4">In The News</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }} className="font-serif text-white text-5xl md:text-7xl drop-shadow-lg">Press</motion.h1>
        </div>
      </section>

      {/* Press List */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-charcoal-light text-sm font-light text-center mb-16 max-w-lg mx-auto">
          For press inquiries, please contact <span className="text-teal">press@lumiere.com</span>
        </motion.p>
        <div className="divide-y divide-charcoal/10">
          {pressItems.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="clickable block py-8 group"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-teal text-xs tracking-[0.3em] uppercase font-medium">{item.outlet}</span>
                    <span className="text-charcoal/20">·</span>
                    <span className="text-charcoal-light text-xs">{item.date}</span>
                  </div>
                  <h3 className="font-serif text-charcoal text-lg md:text-xl group-hover:text-teal transition-colors duration-300">{item.title}</h3>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-charcoal/20 group-hover:text-teal shrink-0 transition-colors">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}
