import React, { useState } from 'react';
import { ShoppingBag, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const tabs = ['Classic', 'Modern', 'Special Editions'];

const products = [
  { id: 1, name: 'Analog Numeral', price: 759.00, originalPrice: null, tag: null, stars: 4, category: 'Classic' },
  { id: 2, name: 'Black Numeral Dial', price: 206.00, originalPrice: 299.00, tag: 'Sale', stars: 5, category: 'Classic' },
  { id: 3, name: 'Golden Automatic', price: 1285.00, originalPrice: null, tag: 'New', stars: 5, category: 'Modern' },
  { id: 4, name: 'Golden Classical', price: 381.00, originalPrice: null, tag: null, stars: 4, category: 'Classic' },
  { id: 5, name: 'Silver Prestige', price: 920.00, originalPrice: null, tag: 'New', stars: 5, category: 'Modern' },
  { id: 6, name: 'Midnight Edition', price: 1640.00, originalPrice: 1999.00, tag: 'Limited', stars: 5, category: 'Special Editions' },
];

const WatchCard = ({ product, color = '#c9891a' }) => {
  const { dispatch } = useCart();
  const colors = ['#c9891a', '#e8c46a', '#d4af7a', '#a87c50'];
  const c = colors[product.id % colors.length];
  return (
    <svg viewBox="0 0 160 200" className="w-full h-full">
      <rect x="58" y="5" width="44" height="22" rx="5" fill={c} opacity="0.35"/>
      <rect x="58" y="173" width="44" height="22" rx="5" fill={c} opacity="0.35"/>
      <circle cx="80" cy="100" r="65" fill="#1c1810" stroke={c} strokeWidth="3"/>
      <circle cx="80" cy="100" r="56" fill="#0f0d08" stroke={c} strokeWidth="0.7" opacity="0.6"/>
      {[...Array(12)].map((_, i) => {
        const a = (i * 30 - 90) * Math.PI / 180;
        return <line key={i}
          x1={80 + 50 * Math.cos(a)} y1={100 + 50 * Math.sin(a)}
          x2={80 + (i % 3 === 0 ? 40 : 44) * Math.cos(a)} y2={100 + (i % 3 === 0 ? 40 : 44) * Math.sin(a)}
          stroke={i % 3 === 0 ? c : "#4a3d20"} strokeWidth={i % 3 === 0 ? "2" : "1"}
        />;
      })}
      <line x1="80" y1="100" x2="80" y2="60" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="80" y1="100" x2="112" y2="110" stroke="#e8d5a0" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="80" cy="100" r="4.5" fill={c}/>
      <text x="80" y="86" textAnchor="middle" fill={c} fontSize="7" fontFamily="serif" letterSpacing="1.5">BRIONZZ</text>
    </svg>
  );
};

const BestInStore = () => {
  const [activeTab, setActiveTab] = useState('Classic');
  const { dispatch } = useCart();
  const filtered = products.filter(p => p.category === activeTab);

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-px w-16 bg-gold-700/50" />
            <h2 className="font-display text-4xl text-amber-50">Best In Store</h2>
            <div className="h-px w-16 bg-gold-700/50" />
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-center gap-8 mt-6">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-sans text-sm tracking-widest uppercase transition-all duration-300 pb-1 ${
                  activeTab === tab
                    ? 'text-gold-400 border-b border-gold-400'
                    : 'text-amber-100/40 hover:text-amber-100/70'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(filtered.length ? filtered : products.slice(0, 4)).map(product => (
            <div key={product.id} className="group relative">
              {/* Tag */}
              {product.tag && (
                <span className={`absolute top-2 left-2 z-10 font-sans text-xs px-2 py-0.5 tracking-wider ${
                  product.tag === 'Sale' ? 'bg-red-700 text-white' :
                  product.tag === 'Limited' ? 'bg-gold-600 text-dark-900' : 'bg-dark-700 border border-gold-700/50 text-gold-400'
                }`}>
                  {product.tag}
                </span>
              )}

              {/* Image */}
              <div className="bg-dark-700 border border-gold-900/20 group-hover:border-gold-700/50 transition-all duration-500 aspect-square p-6 flex items-center justify-center mb-4 overflow-hidden relative">
                <div className="w-full h-full group-hover:scale-105 transition-transform duration-700">
                  <WatchCard product={product} />
                </div>
                {/* Quick add button */}
                <button
                  onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id: product.id, name: product.name, price: product.price } })}
                  className="absolute bottom-0 left-0 right-0 bg-gold-600 text-dark-900 font-sans text-xs tracking-widest uppercase py-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={13} /> Add to Cart
                </button>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-body text-amber-100 text-base mb-1 group-hover:text-gold-400 transition-colors">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className={i < product.stars ? 'fill-gold-400 text-gold-400' : 'text-amber-100/20'} />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-sans text-gold-400 font-medium">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="font-sans text-amber-100/30 text-sm line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestInStore;
