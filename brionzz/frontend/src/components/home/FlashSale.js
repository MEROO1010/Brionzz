import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { label: "Men's Watch", discount: '25% Discount', color: 'from-dark-800 to-dark-900', accent: '#c9891a' },
  { label: "Women's Watch", discount: '30% Discount', color: 'from-amber-950 to-dark-900', accent: '#e8c46a' },
  { label: "Couple's Watch", discount: '20% Discount', color: 'from-dark-700 to-dark-900', accent: '#c9891a' },
];

const WatchSVG = ({ style = 'round', color = '#c9891a' }) => (
  <svg viewBox="0 0 120 120" className="w-full h-full opacity-70">
    <rect x="45" y="5" width="30" height="15" rx="3" fill={color} opacity="0.4"/>
    <rect x="45" y="100" width="30" height="15" rx="3" fill={color} opacity="0.4"/>
    <circle cx="60" cy="60" r="45" fill="#1c1810" stroke={color} strokeWidth="2.5"/>
    <circle cx="60" cy="60" r="38" fill="#12100a" stroke={color} strokeWidth="0.5" opacity="0.5"/>
    <line x1="60" y1="60" x2="60" y2="30" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <line x1="60" y1="60" x2="80" y2="68" stroke="#e8d5a0" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="60" cy="60" r="3" fill={color}/>
    <text x="60" y="75" textAnchor="middle" fill={color} fontSize="6" fontFamily="serif" letterSpacing="1.5">BRIONZZ</text>
  </svg>
);

const FlashSale = () => (
  <section className="py-4 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
      {categories.map((cat, i) => (
        <Link key={i} to="/shop" className="group relative overflow-hidden">
          <div className={`relative bg-gradient-to-br ${cat.color} aspect-[3/2] flex items-center justify-between px-8 border border-gold-900/20 hover:border-gold-700/50 transition-all duration-500`}>
            {/* Text */}
            <div>
              <span className="font-sans text-xs tracking-widest uppercase text-gold-500 block mb-1">Flash Sale</span>
              <h3 className="font-display text-xl text-amber-50 font-semibold mb-1">{cat.label}</h3>
              <p className="font-sans text-sm text-gold-400">{cat.discount}</p>
            </div>
            {/* Watch visual */}
            <div className="w-24 h-24 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <WatchSVG color={cat.accent} />
            </div>
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gold-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default FlashSale;
