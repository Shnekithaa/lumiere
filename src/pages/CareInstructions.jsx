import { motion } from 'framer-motion';

const careCategories = [
  {
    title: 'Silk',
    icon: '🧵',
    instructions: [
      'Hand wash in cold water (max 30°C) with a pH-neutral detergent.',
      'Never wring or twist — gently press water out with a clean towel.',
      'Dry flat in shade; avoid direct sunlight which can fade color.',
      'Iron on the lowest setting while slightly damp, using a pressing cloth.',
      'Store on padded hangers to preserve the drape.',
    ],
  },
  {
    title: 'Cashmere',
    icon: '🐑',
    instructions: [
      'Hand wash in lukewarm water with a cashmere-specific detergent.',
      'Soak for no more than 5 minutes — do not agitate.',
      'Roll in a towel to remove excess water, then reshape and dry flat.',
      'Use a cashmere comb to gently remove pills after wearing.',
      'Store folded (never hang) in breathable cotton dust bags.',
    ],
  },
  {
    title: 'Wool',
    icon: '🧶',
    instructions: [
      'Dry clean recommended for tailored pieces.',
      'For knits, hand wash in cool water with wool-safe detergent.',
      'Reshape while damp and dry flat on a clean towel.',
      'Steam rather than iron to remove wrinkles.',
      'Use cedar blocks for storage to repel moths naturally.',
    ],
  },
  {
    title: 'Linen',
    icon: '🌿',
    instructions: [
      'Machine wash on a gentle cycle at 30–40°C.',
      'Use a mild, eco-friendly detergent — avoid bleach.',
      'Line dry naturally; linen softens beautifully over time.',
      'Iron while damp at medium-high heat for a crisp finish, or embrace the natural crinkle.',
      'Store loosely folded to prevent permanent creasing.',
    ],
  },
  {
    title: 'Leather',
    icon: '👜',
    instructions: [
      'Wipe gently with a soft, slightly damp cloth after each use.',
      'Apply a quality leather conditioner every 3–6 months.',
      'Avoid exposure to rain, direct heat, and prolonged sunlight.',
      'Store stuffed with acid-free tissue paper in a dust bag.',
      'If wet, let it air-dry naturally — never use a hair dryer.',
    ],
  },
];

export default function CareInstructions() {
  return (
    <div className="bg-cream min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Help</p>
          <h1 className="font-serif text-charcoal text-4xl md:text-5xl">Care Instructions</h1>
          <p className="text-charcoal-light text-sm font-light mt-4 max-w-lg mx-auto">
            Proper care extends the life of your garments. Below are our guidelines for each fabric type used in LUMIÈRE collections.
          </p>
        </motion.div>

        <div className="space-y-12">
          {careCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="bg-cream-light rounded-sm p-8 md:p-10"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h2 className="font-serif text-charcoal text-2xl">{cat.title}</h2>
              </div>
              <ul className="space-y-3">
                {cat.instructions.map((inst, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="text-teal mt-0.5 text-xs">●</span>
                    <p className="text-charcoal-light text-sm font-light leading-relaxed">{inst}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-16 text-center">
          <p className="text-charcoal font-serif text-lg mb-2">Complimentary Repairs</p>
          <p className="text-charcoal-light text-sm font-light max-w-md mx-auto">
            LUMIÈRE offers free repairs and alterations for the lifetime of every garment. Contact <span className="text-teal">care@lumiere.com</span> to arrange service.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
