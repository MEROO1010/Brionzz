import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { items, total, count, dispatch } = useCart();

  if (items.length === 0) return (
    <div className="pt-24 min-h-screen bg-dark-900 flex flex-col items-center justify-center px-6">
      <ShoppingBag size={64} className="text-gold-800/50 mb-6" />
      <h2 className="font-display text-3xl text-amber-50 mb-3">Your cart is empty</h2>
      <p className="font-body text-amber-100/50 mb-8">Discover our exceptional timepieces</p>
      <Link to="/shop" className="bg-gold-600 hover:bg-gold-500 text-dark-900 font-sans text-sm tracking-widest uppercase px-8 py-3 transition-all">
        Browse Collection
      </Link>
    </div>
  );

  return (
    <div className="pt-24 min-h-screen bg-dark-900 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/shop" className="text-gold-500 hover:text-gold-300 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-display text-4xl text-amber-50">Your Cart ({count})</h1>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-6 bg-dark-800 border border-gold-900/20 p-5">
                <div className="w-16 h-16 bg-dark-700 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 60 80" className="w-full h-full">
                    <circle cx="30" cy="40" r="25" fill="#1c1810" stroke="#c9891a" strokeWidth="1.5"/>
                    <line x1="30" y1="40" x2="30" y2="22" stroke="#c9891a" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="30" y1="40" x2="44" y2="46" stroke="#e8d5a0" strokeWidth="1" strokeLinecap="round"/>
                    <circle cx="30" cy="40" r="2.5" fill="#c9891a"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-body text-amber-100">{item.name}</h3>
                  <span className="font-sans text-gold-400 text-sm">${item.price.toLocaleString()}.00</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: Math.max(1, item.quantity - 1) } })}
                    className="w-7 h-7 border border-gold-800/40 flex items-center justify-center text-amber-100/70 hover:border-gold-500 hover:text-gold-400 transition-all">
                    <Minus size={12} />
                  </button>
                  <span className="font-sans text-amber-100 w-4 text-center">{item.quantity}</span>
                  <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.quantity + 1 } })}
                    className="w-7 h-7 border border-gold-800/40 flex items-center justify-center text-amber-100/70 hover:border-gold-500 hover:text-gold-400 transition-all">
                    <Plus size={12} />
                  </button>
                </div>
                <span className="font-sans text-amber-50 font-medium w-20 text-right">
                  ${(item.price * item.quantity).toLocaleString()}.00
                </span>
                <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                  className="text-amber-100/30 hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <div className="bg-dark-800 border border-gold-900/20 p-6 h-fit">
            <h2 className="font-display text-2xl text-amber-50 mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between font-sans text-sm text-amber-100/60">
                <span>Subtotal</span><span>${total.toLocaleString()}.00</span>
              </div>
              <div className="flex justify-between font-sans text-sm text-amber-100/60">
                <span>Shipping</span><span className="text-gold-400">Free</span>
              </div>
              <div className="h-px bg-gold-900/30 my-4" />
              <div className="flex justify-between font-display text-xl text-amber-50">
                <span>Total</span><span className="text-gold-400">${total.toLocaleString()}.00</span>
              </div>
            </div>
            <button className="w-full bg-gold-600 hover:bg-gold-500 text-dark-900 font-sans text-sm tracking-widest uppercase py-4 transition-all duration-300">
              Proceed to Checkout
            </button>
            <button
              onClick={() => dispatch({ type: 'CLEAR' })}
              className="w-full mt-3 border border-gold-800/40 text-amber-100/40 hover:text-amber-100/70 hover:border-gold-700/60 font-sans text-xs tracking-widest uppercase py-3 transition-all"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
