import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  { id: 1, text: "The craftsmanship is extraordinary. Every detail speaks of luxury and precision — truly an heirloom piece.", author: "William Amorim" },
  { id: 2, text: "Wearing a Brionzz is a statement. The Roman Numeral dial commands attention wherever I go.", author: "Sophia Laurent" },
  { id: 3, text: "Customer service was impeccable. The watch arrived in stunning packaging and exceeded every expectation.", author: "James Whitmore" },
];

const Testimonial = () => {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  return (
    <section className="py-20 px-6 bg-gradient-to-r from-dark-800 via-dark-700 to-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="w-96 h-96 rounded-full border-4 border-gold-400" />
      </div>
      <div className="max-w-3xl mx-auto text-center relative">
        <Quote size={32} className="text-gold-500 mx-auto mb-8 opacity-60" />
        <blockquote className="font-display text-2xl lg:text-3xl text-amber-100/90 italic leading-relaxed mb-8">
          "{t.text}"
        </blockquote>
        <p className="font-sans text-sm tracking-widest uppercase text-gold-500 mb-8">— {t.author}</p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIdx((idx - 1 + testimonials.length) % testimonials.length)}
            className="w-8 h-8 border border-gold-700/40 flex items-center justify-center text-gold-400 hover:bg-gold-600 hover:text-dark-900 hover:border-gold-600 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === idx ? 'bg-gold-400 w-6' : 'bg-gold-800/50'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setIdx((idx + 1) % testimonials.length)}
            className="w-8 h-8 border border-gold-700/40 flex items-center justify-center text-gold-400 hover:bg-gold-600 hover:text-dark-900 hover:border-gold-600 transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
