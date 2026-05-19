import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Red & Black Numeral', count: '1,204', color: '#1a0808', accent: '#c44' },
  { name: 'Platinum Numeral', count: '481', color: '#0f0f18', accent: '#b8bcd0' },
  { name: 'Golden Automatic', count: '738', color: '#1a1000', accent: '#c9891a' },
  { name: 'Golden Classical', count: '95', color: '#150f00', accent: '#e8c46a' },
  { name: 'Classical Numeral', count: '97', color: '#080c12', accent: '#5b8db8' },
];

const CategoryWatch = ({ color, accent }) => (
  <svg viewBox="0 0 120 160" className="w-full h-full">
    <rect x="43" y="6" width="34" height="20" rx="5" fill={accent} opacity="0.4"/>
    <rect x="43" y="134" width="34" height="20" rx="5" fill={accent} opacity="0.4"/>
    <circle cx="60" cy="80" r="55" fill={color} stroke={accent} strokeWidth="2.5"/>
    <circle cx="60" cy="80" r="47" fill="#0a0804" stroke={accent} strokeWidth="0.5" opacity="0.5"/>
    <line x1="60" y1="80" x2="60" y2="44" stroke={accent} strokeWidth="2" strokeLinecap="round"/>
    <line x1="60" y1="80" x2="86" y2="90" stroke="#e8d5a0" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="60" cy="80" r="4" fill={accent}/>
    <text x="60" y="70" textAnchor="middle" fill={accent} fontSize="7" fontFamily="serif" letterSpacing="1.5">BRIONZZ</text>
  </svg>
);

const ProductCategories = () => (
  <section className="py-20 px-6 bg-dark-800">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="h-px w-16 bg-gold-700/50" />
          <h2 className="font-display text-4xl text-amber-50">Product Categories</h2>
          <div className="h-px w-16 bg-gold-700/50" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat, i) => (
          <Link key={i} to="/shop" className="group">
            <div
              className="aspect-square flex items-center justify-center p-6 rounded-lg border border-gold-900/20 group-hover:border-gold-600/50 transition-all duration-500 overflow-hidden relative"
              style={{ backgroundColor: cat.color }}
            >
              <div className="w-4/5 h-4/5 group-hover:scale-110 transition-transform duration-500">
                <CategoryWatch color={cat.color} accent={cat.accent} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-3 text-center">
              <span className="font-sans text-xs tracking-wider text-amber-100/40">{cat.count} Items</span>
              <h3 className="font-body text-sm text-amber-100 group-hover:text-gold-400 transition-colors mt-0.5">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ProductCategories;
