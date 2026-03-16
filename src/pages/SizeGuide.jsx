import { useState } from 'react';
import { motion } from 'framer-motion';

const categories = ['Tops & Blouses', 'Outerwear', 'Trousers & Skirts', 'Dresses'];

const sizeData = {
  'Tops & Blouses': {
    headers: ['Size', 'EU', 'US', 'UK', 'Bust (cm)', 'Waist (cm)'],
    rows: [
      ['XS', '34', '0-2', '6', '80-84', '60-64'],
      ['S', '36', '4', '8', '84-88', '64-68'],
      ['M', '38', '6-8', '10', '88-92', '68-72'],
      ['L', '40', '10', '12', '92-96', '72-76'],
      ['XL', '42', '12', '14', '96-100', '76-80'],
    ],
  },
  'Outerwear': {
    headers: ['Size', 'EU', 'US', 'UK', 'Chest (cm)', 'Shoulder (cm)'],
    rows: [
      ['XS', '34', '0-2', '6', '82-86', '37'],
      ['S', '36', '4', '8', '86-90', '38'],
      ['M', '38', '6-8', '10', '90-94', '39.5'],
      ['L', '40', '10', '12', '94-98', '41'],
      ['XL', '42', '12', '14', '98-102', '42.5'],
    ],
  },
  'Trousers & Skirts': {
    headers: ['Size', 'EU', 'US', 'UK', 'Waist (cm)', 'Hip (cm)'],
    rows: [
      ['XS', '34', '0-2', '6', '60-64', '86-90'],
      ['S', '36', '4', '8', '64-68', '90-94'],
      ['M', '38', '6-8', '10', '68-72', '94-98'],
      ['L', '40', '10', '12', '72-76', '98-102'],
      ['XL', '42', '12', '14', '76-80', '102-106'],
    ],
  },
  'Dresses': {
    headers: ['Size', 'EU', 'US', 'UK', 'Bust (cm)', 'Waist (cm)', 'Hip (cm)'],
    rows: [
      ['XS', '34', '0-2', '6', '80-84', '60-64', '86-90'],
      ['S', '36', '4', '8', '84-88', '64-68', '90-94'],
      ['M', '38', '6-8', '10', '88-92', '68-72', '94-98'],
      ['L', '40', '10', '12', '92-96', '72-76', '98-102'],
      ['XL', '42', '12', '14', '96-100', '76-80', '102-106'],
    ],
  },
};

export default function SizeGuide() {
  const [active, setActive] = useState(categories[0]);
  const data = sizeData[active];

  return (
    <div className="bg-cream min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-teal text-xs tracking-[0.4em] uppercase mb-3">Help</p>
          <h1 className="font-serif text-charcoal text-4xl md:text-5xl">Size Guide</h1>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`clickable px-5 py-2 text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 ${active === cat ? 'bg-charcoal text-cream' : 'border border-charcoal/15 text-charcoal hover:border-teal hover:text-teal'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-charcoal/15">
                {data.headers.map((h) => (
                  <th key={h} className="py-3 px-4 text-left text-[10px] tracking-[0.3em] uppercase text-charcoal-light font-normal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row, i) => (
                <tr key={i} className="border-b border-charcoal/8 hover:bg-cream-light transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className={`py-3 px-4 ${j === 0 ? 'font-medium text-charcoal' : 'text-charcoal-light font-light'}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Measurement tips */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-16 p-8 bg-cream-light rounded-sm">
          <h3 className="font-serif text-charcoal text-lg mb-4">How to Measure</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-teal text-xs tracking-widest uppercase mb-1">Bust</p>
              <p className="text-charcoal-light font-light">Measure around the fullest part of your bust, keeping the tape level.</p>
            </div>
            <div>
              <p className="text-teal text-xs tracking-widest uppercase mb-1">Waist</p>
              <p className="text-charcoal-light font-light">Measure at your natural waistline, the narrowest part of your torso.</p>
            </div>
            <div>
              <p className="text-teal text-xs tracking-widest uppercase mb-1">Hip</p>
              <p className="text-charcoal-light font-light">Measure around the fullest part of your hips, approximately 20 cm below your waist.</p>
            </div>
          </div>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center text-charcoal-light text-xs font-light mt-8">
          Need help finding your perfect fit? Contact <span className="text-teal">help@lumiere.com</span>
        </motion.p>
      </div>
    </div>
  );
}
