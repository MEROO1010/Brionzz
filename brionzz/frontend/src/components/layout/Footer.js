import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <footer className="bg-dark-800 border-t border-gold-900/30">
      {/* Newsletter Strip */}
      <div className="bg-dark-700 py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-display text-3xl text-gold-400 mb-3">Newsletter</h3>
          <div className="w-12 h-px bg-gold-500 mx-auto mb-4" />
          <p className="font-body text-amber-100/60 mb-8 tracking-wide">
            Subscribe to receive exclusive offers and the latest news about our luxury timepieces.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-0 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-dark-900 border border-gold-800/40 px-5 py-3 text-amber-100 font-sans text-sm placeholder-amber-100/30 focus:outline-none focus:border-gold-500 transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-gold-600 hover:bg-gold-500 text-dark-900 font-sans font-medium text-sm tracking-widest uppercase px-6 py-3 transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Brand Partners Strip */}
      <div className="border-t border-b border-gold-900/20 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12">
          {['BOOST', 'NW', 'ALASKA', 'NIPSTER'].map(brand => (
            <span key={brand} className="font-display text-xl font-bold text-amber-100/15 tracking-[0.3em] hover:text-amber-100/30 transition-colors cursor-pointer">
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h4 className="font-display text-lg text-gold-400 mb-6 tracking-wider">Help</h4>
          <ul className="space-y-3">
            {['FAQ', 'Shipping Policy', 'Returns & Exchange', 'Order Tracking', 'Size Guide'].map(item => (
              <li key={item}>
                <Link to="#" className="font-sans text-sm text-amber-100/50 hover:text-gold-400 transition-colors tracking-wide">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold-400 mb-6 tracking-wider">Support</h4>
          <ul className="space-y-3">
            {['My Account', 'Login', 'Register', 'Wishlist', 'Checkout'].map(item => (
              <li key={item}>
                <Link to="#" className="font-sans text-sm text-amber-100/50 hover:text-gold-400 transition-colors tracking-wide">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold-400 mb-6 tracking-wider">Information</h4>
          <ul className="space-y-3">
            {['About Us', 'Contact Us', 'Privacy Policy', 'Terms & Conditions', 'Sitemap'].map(item => (
              <li key={item}>
                <Link to="#" className="font-sans text-sm text-amber-100/50 hover:text-gold-400 transition-colors tracking-wide">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold-400 mb-6 tracking-wider">Address</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-amber-100/50">
              <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
              <span className="font-sans text-sm">123 Luxury Avenue, Dubai, UAE</span>
            </li>
            <li className="flex gap-3 text-amber-100/50">
              <Phone size={16} className="text-gold-500 shrink-0 mt-0.5" />
              <span className="font-sans text-sm">+971 4 000 0000</span>
            </li>
            <li className="flex gap-3 text-amber-100/50">
              <Mail size={16} className="text-gold-500 shrink-0 mt-0.5" />
              <span className="font-sans text-sm">info@brionzz.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold-900/20 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-gold-400 tracking-widest">BRIONZZ</span>
          </div>
          <p className="font-sans text-sm text-amber-100/30">
            © {new Date().getFullYear()} Brionzz. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="text-amber-100/40 hover:text-gold-400 transition-colors duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
