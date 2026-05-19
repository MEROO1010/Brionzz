import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';

const posts = [
  { id: 1, date: 'July 5, 2019', title: 'The Story Behind a Super Watch', excerpt: 'A deep dive into the craftsmanship and heritage that goes into every Brionzz timepiece — from the movement to the final polish.', category: 'Heritage', readTime: '5 min' },
  { id: 2, date: 'May 25, 2019', title: '5 Irresistible Swiss Rolex Watches', excerpt: 'Our curated selection of the most exceptional Swiss-made movements that have defined luxury horology for generations.', category: 'Reviews', readTime: '8 min' },
];

const RecentBlog = () => (
  <section className="py-20 px-6 bg-dark-900">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="h-px w-16 bg-gold-700/50" />
          <h2 className="font-display text-4xl text-amber-50">Recent Blog</h2>
          <div className="h-px w-16 bg-gold-700/50" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {posts.map(post => (
          <article key={post.id} className="group grid sm:grid-cols-2 gap-0 border border-gold-900/20 hover:border-gold-700/40 transition-all duration-500">
            {/* Image placeholder */}
            <div className="bg-dark-700 aspect-[4/3] sm:aspect-auto overflow-hidden relative flex items-center justify-center">
              <div className="w-32 h-32 opacity-20 group-hover:opacity-30 transition-opacity group-hover:scale-110 transition-transform duration-700">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <circle cx="60" cy="60" r="55" fill="#1c1810" stroke="#c9891a" strokeWidth="2"/>
                  <circle cx="60" cy="60" r="45" fill="#0f0d08" stroke="#c9891a" strokeWidth="0.5" opacity="0.5"/>
                  <line x1="60" y1="60" x2="60" y2="24" stroke="#c9891a" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="60" y1="60" x2="86" y2="70" stroke="#e8d5a0" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="60" cy="60" r="4" fill="#c9891a"/>
                </svg>
              </div>
              <div className="absolute top-3 left-3 bg-gold-600 px-2 py-0.5">
                <span className="font-sans text-xs text-dark-900 font-medium">{post.category}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 bg-dark-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={12} className="text-gold-500" />
                  <span className="font-sans text-xs text-amber-100/40 tracking-wider">{post.date}</span>
                  <span className="font-sans text-xs text-amber-100/30">· {post.readTime} read</span>
                </div>
                <h3 className="font-display text-xl text-amber-100 group-hover:text-gold-400 transition-colors mb-3 leading-snug">
                  {post.title}
                </h3>
                <p className="font-body text-sm text-amber-100/50 leading-relaxed mb-5">
                  {post.excerpt}
                </p>
              </div>
              <Link to="#" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-gold-500 hover:text-gold-300 group/link transition-colors">
                Read More
                <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default RecentBlog;
