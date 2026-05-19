import React, { useState } from 'react';
import { Filter, SlidersHorizontal, ShoppingBag, Star, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

const allProducts = [
  { id: 1, name: 'Analog Numeral', price: 759, category: 'Classic', stars: 4, tag: null },
  { id: 2, name: 'Black Numeral Dial', price: 206, category: 'Classic', stars: 5, tag: 'Sale' },
  { id: 3, name: 'Golden Automatic', price: 1285, category: 'Automatic', stars: 5, tag: 'New' },
  { id: 4, name: 'Golden Classical', price: 381, category: 'Classic', stars: 4, tag: null },
  { id: 5, name: 'Silver Prestige', price: 920, category: 'Automatic', stars: 5, tag: 'New' },
  { id: 6, name: 'Midnight Edition', price: 1640, category: 'Special', stars: 5, tag: 'Limited' },
  { id: 7, name: 'Red & Black Numeral', price: 445, category: 'Classic', stars: 4, tag: null },
  { id: 8, name: 'Platinum Classic', price: 1100, category: 'Platinum', stars: 5, tag: null },
];

const WatchSVG = ({ id }) => {
  const colors = ['#c9891a', '#e8c46a', '#d4af7a', '#a87c50', '#c44', '#b8bcd0', '#c9891a', '#d4d0c8'];
  const c = colors[id % colors.length];
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full">
      <rect x="43" y="6" width="34" height="20" rx="5" fill={c} opacity="0.4"/>
      <rect x="43" y="134" width="34" height="20" rx="5" fill={c} opacity="0.4"/>
      <circle cx="60" cy="80" r="55" fill="#1c1810" stroke={c} strokeWidth="2.5"/>
      <circle cx="60" cy="80" r="47" fill="#0a0804" stroke={c} strokeWidth="0.5" opacity="0.5"/>
      <line x1="60" y1="80" x2="60" y2="44" stroke={c} strokeWidth="2" strokeLinecap="round"/>
      <line x1="60" y1="80" x2="86" y2="90" stroke="#e8d5a0" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="60" cy="80" r="4" fill={c}/>
      <text x="60" y="70" textAnchor="middle" fill={c} fontSize="7" fontFamily="serif" letterSpacing="1.5">BRIONZZ</text>
    </svg>
  );
};

const ShopPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const { dispatch } = useCart();

  const categories = ['All', 'Classic', 'Automatic', 'Special', 'Platinum'];
  const filtered = allProducts.filter(p => activeCategory === 'All' || p.category === activeCategory);

  return (
    <div className="pt-24 min-h-screen bg-dark-900">
      {/* Header */}
      <div className="bg-dark-800 py-12 px-6 border-b border-gold-900/20">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-5xl text-amber-50 mb-2">The Collection</h1>
          <p className="font-body text-amber-100/50">Discover our exceptional timepieces</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Filters Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gold-600 text-dark-900 border-gold-600'
                    : 'border-gold-800/40 text-amber-100/50 hover:border-gold-600/60 hover:text-amber-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-gold-500" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-dark-800 border border-gold-800/40 text-amber-100/70 font-sans text-xs px-3 py-2 focus:outline-none focus:border-gold-500"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(product => (
            <div key={product.id} className="group relative">
              {product.tag && (
                <span className={`absolute top-2 left-2 z-10 font-sans text-xs px-2 py-0.5 tracking-wider ${
                  product.tag === 'Sale' ? 'bg-red-700 text-white' :
                  product.tag === 'Limited' ? 'bg-gold-600 text-dark-900' : 'bg-dark-700 border border-gold-700/50 text-gold-400'
                }`}>{product.tag}</span>
              )}
              <div className="bg-dark-700 border border-gold-900/20 group-hover:border-gold-700/50 transition-all duration-500 aspect-square p-6 flex items-center justify-center mb-4 overflow-hidden relative">
                <div className="w-full h-full group-hover:scale-105 transition-transform duration-700">
                  <WatchSVG id={product.id} />
                </div>
                <button
                  onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id: product.id, name: product.name, price: product.price } })}
                  className="absolute bottom-0 left-0 right-0 bg-gold-600 text-dark-900 font-sans text-xs tracking-widest uppercase py-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={13} /> Add to Cart
                </button>
              </div>
              <h3 className="font-body text-amber-100 text-base mb-1 group-hover:text-gold-400 transition-colors">{product.name}</h3>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className={i < product.stars ? 'fill-gold-400 text-gold-400' : 'text-amber-100/20'} />
                ))}
              </div>
              <span className="font-sans text-gold-400">${product.price.toLocaleString()}.00</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
