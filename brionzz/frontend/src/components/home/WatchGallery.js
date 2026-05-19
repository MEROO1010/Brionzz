import React from 'react';

const watches = [
  { id: 1, name: 'Classic Black', color: '#1a1a1a', accent: '#c9891a' },
  { id: 2, name: 'Silver Elite', color: '#2a2a35', accent: '#e8d5a0' },
  { id: 3, name: 'Gold Prestige', color: '#1c1408', accent: '#e8c46a' },
  { id: 4, name: 'Roman Blue', color: '#0a0f1c', accent: '#7ab8d4' },
  { id: 5, name: 'Midnight Dark', color: '#0a0a0a', accent: '#8b6914' },
  { id: 6, name: 'Rose Edition', color: '#1c0f0f', accent: '#d4907a' },
];

const GalleryWatch = ({ watch, size = 'md' }) => {
  const s = size === 'lg' ? 160 : size === 'sm' ? 80 : 120;
  return (
    <svg viewBox={`0 0 ${s} ${s * 1.35}`} className="w-full h-full">
      <rect x={s * 0.36} y={s * 0.04} width={s * 0.28} height={s * 0.15} rx={s * 0.04} fill={watch.accent} opacity="0.45"/>
      <rect x={s * 0.36} y={s * 1.16} width={s * 0.28} height={s * 0.15} rx={s * 0.04} fill={watch.accent} opacity="0.45"/>
      <circle cx={s * 0.5} cy={s * 0.67} r={s * 0.43} fill={watch.color} stroke={watch.accent} strokeWidth={s * 0.02}/>
      <circle cx={s * 0.5} cy={s * 0.67} r={s * 0.37} fill="#0a0804" stroke={watch.accent} strokeWidth={s * 0.004} opacity="0.5"/>
      <line x1={s * 0.5} y1={s * 0.67} x2={s * 0.5} y2={s * 0.32} stroke={watch.accent} strokeWidth={s * 0.018} strokeLinecap="round"/>
      <line x1={s * 0.5} y1={s * 0.67} x2={s * 0.72} y2={s * 0.75} stroke="#e8d5a0" strokeWidth={s * 0.013} strokeLinecap="round"/>
      <circle cx={s * 0.5} cy={s * 0.67} r={s * 0.04} fill={watch.accent}/>
    </svg>
  );
};

const WatchGallery = () => (
  <section className="py-4 px-6 bg-dark-900">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        {watches.map((watch, i) => (
          <div
            key={watch.id}
            className="group cursor-pointer relative overflow-hidden aspect-[3/4]"
            style={{ backgroundColor: watch.color }}
          >
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-full h-full group-hover:scale-110 transition-transform duration-700">
                <GalleryWatch watch={watch} />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
              <span className="font-body text-xs text-gold-300">{watch.name}</span>
            </div>
            <div className="absolute inset-0 border border-gold-700/0 group-hover:border-gold-700/50 transition-all duration-300" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WatchGallery;
