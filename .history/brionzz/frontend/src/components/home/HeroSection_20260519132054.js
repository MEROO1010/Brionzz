import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import watch1 from '../../assets/images/watch 1.jpg';

const slides = [
  {
    id: 1,
    title: 'Fertuzy',
    badge: 'Exclusive Offer: 25% Off This Week',
    description: 'Lorem ipsum offering it\'s choice, a proven leather top or a vinyl enamel, the best does look also you with a more professional style and has some capacity provided.',
    price: '$450.00',
    cta: 'Explore Arrivals',
    bgClass: 'from-dark-900 via-dark-800 to-dark-700',
  },
  {
    id: 2,
    title: 'Roman Numeral',
    badge: 'Most Wanted of the Year',
    description: 'Precision meets elegance in every tick. Crafted for those who understand that time is the ultimate luxury.',
    price: '$890.00',
    cta: 'Shop Now',
    bgClass: 'from-dark-900 via-dark-700 to-dark-800',
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => { setCurrent(idx); setAnimating(false); }, 400);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <img src={watch1} alt="watch1" />
      <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgClass} transition-all duration-1000`} />

      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23c9891a\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}
      />

      {/* Watch image placeholder (decorative circle) */}
      <div className="absolute right-10 lg:right-24 top-1/2 -translate-y-1/2 w-72 h-72 lg:w-[480px] lg:h-[480px]">
        <div className="w-full h-full rounded-full border border-gold-700/20 flex items-center justify-center relative">
          <div className="absolute inset-4 rounded-full border border-gold-700/15" />
          <div className="absolute inset-8 rounded-full border border-gold-700/10" />
          {/* Watch face SVG */}
          <svg viewBox="0 0 200 200" className="w-48 h-48 lg:w-72 lg:h-72 opacity-80">
            <circle cx="100" cy="100" r="95" fill="#1c1810" stroke="#c9891a" strokeWidth="2"/>
            <circle cx="100" cy="100" r="85" fill="#12100a" stroke="#a86913" strokeWidth="0.5"/>
            {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg,i) => (
              <line key={i}
                x1={100 + 78 * Math.sin(deg * Math.PI/180)}
                y1={100 - 78 * Math.cos(deg * Math.PI/180)}
                x2={100 + (i % 3 === 0 ? 68 : 72) * Math.sin(deg * Math.PI/180)}
                y2={100 - (i % 3 === 0 ? 68 : 72) * Math.cos(deg * Math.PI/180)}
                stroke={i % 3 === 0 ? "#c9891a" : "#6b5a35"} strokeWidth={i % 3 === 0 ? "2.5" : "1"}
              />
            ))}
            <line x1="100" y1="100" x2="100" y2="42" stroke="#c9891a" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="100" y1="100" x2="138" y2="112" stroke="#e8c46a" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="100" cy="100" r="4" fill="#c9891a"/>
            <text x="100" y="75" textAnchor="middle" fill="#c9891a" fontSize="9" fontFamily="serif" letterSpacing="2">BRIONZZ</text>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-12 transition-opacity duration-400 ${animating ? 'opacity-0' : 'opacity-100'}`}>
        <span className="inline-block font-sans text-xs tracking-[0.3em] uppercase text-gold-500 mb-4 border border-gold-700/40 px-4 py-1.5">
          {slide.badge}
        </span>
        <h1 className="font-display text-6xl lg:text-8xl xl:text-9xl font-bold text-amber-50 leading-none mb-6">
          {slide.title}
          <span className="text-gold-400">_</span>
        </h1>
        <p className="font-body text-amber-100/60 text-lg max-w-md mb-4 leading-relaxed">
          {slide.description}
        </p>
        <div className="mb-8">
          <span className="font-sans text-xs tracking-widest text-amber-100/40 uppercase">Starting at</span>
          <div className="font-display text-4xl text-gold-400 font-bold">{slide.price}</div>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-gold-600 hover:bg-gold-500 text-dark-900 font-sans font-medium text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:shadow-lg hover:shadow-gold-900/40 hover:-translate-y-0.5"
        >
          {slide.cta}
        </Link>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-gold-700/40 flex items-center justify-center text-gold-400 hover:bg-gold-600 hover:text-dark-900 hover:border-gold-600 transition-all duration-300"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-6 lg:right-auto lg:left-20 top-1/2 -translate-y-1/2 w-10 h-10 border border-gold-700/40 flex items-center justify-center text-gold-400 hover:bg-gold-600 hover:text-dark-900 hover:border-gold-600 transition-all duration-300"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 ${i === current ? 'w-8 h-1.5 bg-gold-400' : 'w-2 h-1.5 bg-gold-700/40 hover:bg-gold-600'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
