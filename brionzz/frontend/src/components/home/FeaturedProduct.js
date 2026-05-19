import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FeaturedProduct = () => (
  <section className="relative overflow-hidden bg-dark-800 py-24 px-6">
    {/* Background circles */}
    <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-gold-800/10" />
    <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-gold-800/15" />

    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Watch Visual */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-64 h-64 lg:w-96 lg:h-96">
            {/* Outer glow rings */}
            <div className="absolute inset-0 rounded-full border border-gold-700/10 animate-pulse" />
            <div className="absolute inset-4 rounded-full border border-gold-700/15" />
            <div className="absolute inset-8 rounded-full border border-gold-600/20" />

            <svg viewBox="0 0 300 400" className="w-full h-full">
              <rect x="108" y="8" width="84" height="38" rx="8" fill="#c9891a" opacity="0.4"/>
              <rect x="108" y="354" width="84" height="38" rx="8" fill="#c9891a" opacity="0.4"/>
              <circle cx="150" cy="196" r="130" fill="#1c1810" stroke="#c9891a" strokeWidth="4"/>
              <circle cx="150" cy="196" r="118" fill="#0f0d08" stroke="#a86913" strokeWidth="1"/>
              <circle cx="150" cy="196" r="105" fill="#12100a" stroke="#c9891a" strokeWidth="0.5" opacity="0.4"/>
              {[...Array(12)].map((_, i) => {
                const a = (i * 30 - 90) * Math.PI / 180;
                const isMain = i % 3 === 0;
                return <g key={i}>
                  <line
                    x1={150 + 100 * Math.cos(a)} y1={196 + 100 * Math.sin(a)}
                    x2={150 + (isMain ? 82 : 88) * Math.cos(a)} y2={196 + (isMain ? 82 : 88) * Math.sin(a)}
                    stroke={isMain ? "#c9891a" : "#6b5a35"} strokeWidth={isMain ? "3" : "1.5"}
                  />
                  {isMain && <text
                    x={150 + 68 * Math.cos(a)} y={196 + 68 * Math.sin(a) + 4}
                    textAnchor="middle" fill="#c9891a" fontSize="12" fontFamily="serif"
                  >{[12, 3, 6, 9][i / 3]}</text>}
                </g>;
              })}
              <line x1="150" y1="196" x2="150" y2="110" stroke="#c9891a" strokeWidth="3.5" strokeLinecap="round"/>
              <line x1="150" y1="196" x2="220" y2="220" stroke="#e8d5a0" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="150" y1="196" x2="140" y2="260" stroke="#c9891a" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
              <circle cx="150" cy="196" r="7" fill="#c9891a"/>
              <circle cx="150" cy="196" r="3" fill="#0f0d08"/>
              <text x="150" y="175" textAnchor="middle" fill="#c9891a" fontSize="10" fontFamily="serif" letterSpacing="3">BRIONZZ</text>
              <text x="150" y="218" textAnchor="middle" fill="#6b5a35" fontSize="7" letterSpacing="1">AUTOMATIC</text>
            </svg>
          </div>

          {/* Floating badge */}
          <div className="absolute top-4 right-0 lg:-right-4 bg-gold-600 px-4 py-2">
            <span className="font-sans text-xs font-bold text-dark-900 tracking-wider uppercase">Most Wanted</span>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-block font-sans text-xs tracking-[0.3em] uppercase text-gold-500 mb-4">
            — Most Wanted of the Year
          </span>
          <h2 className="font-display text-5xl lg:text-6xl text-amber-50 font-bold leading-tight mb-6">
            Roman or<br />
            <span className="text-gold-400 italic">Numeral</span>
          </h2>
          <p className="font-body text-amber-100/60 text-lg leading-relaxed mb-4">
            Perhaps the most complimenting choice — the Black Dial. This style, alongside Pair Big Date and Pair Time-Zone — its a piece that truly embodies the art of time.
          </p>
          <p className="font-body text-amber-100/50 text-base leading-relaxed mb-8">
            Engineered with Swiss-made movement and sapphire crystal, each piece is a testament to our uncompromising standards.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 font-sans text-sm tracking-widest uppercase text-gold-400 hover:text-gold-300 transition-colors group"
          >
            Shop Now
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedProduct;
