import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductPage = () => {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const product = {
    id: Number(id), name: 'Golden Automatic',
    price: 1285, stars: 5,
    description: 'A masterpiece of horological engineering, the Golden Automatic features a Swiss-made self-winding movement with 72-hour power reserve. Hand-finished case in 18k gold-plated stainless steel with sapphire crystal.',
    features: ['Swiss Automatic Movement', 'Sapphire Crystal Glass', '100m Water Resistance', '18K Gold Plating', '72-Hour Power Reserve'],
  };

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', payload: { id: product.id, name: product.name, price: product.price } });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-24 min-h-screen bg-dark-900 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <Link to="/shop" className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-300 font-sans text-sm tracking-wider mb-10 transition-colors">
          <ArrowLeft size={16} /> Back to Shop
        </Link>
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="bg-dark-800 border border-gold-900/20 aspect-square flex items-center justify-center p-12">
            <svg viewBox="0 0 200 260" className="w-3/4 h-3/4">
              <rect x="72" y="10" width="56" height="32" rx="8" fill="#c9891a" opacity="0.4"/>
              <rect x="72" y="218" width="56" height="32" rx="8" fill="#c9891a" opacity="0.4"/>
              <circle cx="100" cy="130" r="88" fill="#1c1810" stroke="#c9891a" strokeWidth="3"/>
              <circle cx="100" cy="130" r="75" fill="#0f0d08" stroke="#c9891a" strokeWidth="0.7" opacity="0.5"/>
              {[...Array(12)].map((_, i) => {
                const a = (i * 30 - 90) * Math.PI / 180;
                return <line key={i} x1={100 + 70 * Math.cos(a)} y1={130 + 70 * Math.sin(a)} x2={100 + (i%3===0?56:62)*Math.cos(a)} y2={130 + (i%3===0?56:62)*Math.sin(a)} stroke={i%3===0?"#c9891a":"#4a3d20"} strokeWidth={i%3===0?"2.5":"1.5"}/>;
              })}
              <line x1="100" y1="130" x2="100" y2="76" stroke="#c9891a" strokeWidth="3" strokeLinecap="round"/>
              <line x1="100" y1="130" x2="148" y2="146" stroke="#e8d5a0" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="100" cy="130" r="6" fill="#c9891a"/>
              <text x="100" y="113" textAnchor="middle" fill="#c9891a" fontSize="9" fontFamily="serif" letterSpacing="2">BRIONZZ</text>
              <text x="100" y="148" textAnchor="middle" fill="#6b5a35" fontSize="7" letterSpacing="1.5">AUTOMATIC</text>
            </svg>
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-sans text-xs tracking-widest uppercase text-gold-500 mb-3">Automatic Collection</span>
            <h1 className="font-display text-5xl text-amber-50 mb-4">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold-400 text-gold-400"/>)}
              <span className="font-sans text-sm text-amber-100/40">(24 reviews)</span>
            </div>
            <div className="font-display text-4xl text-gold-400 mb-6">${product.price.toLocaleString()}.00</div>
            <p className="font-body text-amber-100/60 leading-relaxed mb-8">{product.description}</p>
            <ul className="mb-8 space-y-2">
              {product.features.map(f => (
                <li key={f} className="flex items-center gap-2 font-sans text-sm text-amber-100/60">
                  <Check size={14} className="text-gold-500" />{f}
                </li>
              ))}
            </ul>
            <div className="flex gap-4">
              <button onClick={handleAdd} className={`flex-1 flex items-center justify-center gap-2 font-sans text-sm tracking-widest uppercase py-4 transition-all duration-300 ${added ? 'bg-green-700 text-white' : 'bg-gold-600 hover:bg-gold-500 text-dark-900'}`}>
                {added ? <><Check size={16}/> Added</> : <><ShoppingBag size={16}/> Add to Cart</>}
              </button>
              <button className="w-14 border border-gold-800/40 flex items-center justify-center text-amber-100/50 hover:text-gold-400 hover:border-gold-600 transition-all">
                <Heart size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
