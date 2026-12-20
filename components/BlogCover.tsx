const GRADIENTS: Record<string, string> = {
  'AI Marketing': 'from-blue-600 via-indigo-600 to-violet-700',
  'Meta Ads': 'from-sky-500 via-blue-600 to-indigo-700',
  'Google Ads': 'from-emerald-500 via-teal-600 to-cyan-700',
  'Automation': 'from-violet-600 via-purple-600 to-fuchsia-700',
  'Tracking & Analytics': 'from-amber-500 via-orange-600 to-rose-600',
  'SEO': 'from-lime-500 via-emerald-600 to-teal-700',
  'Marketing': 'from-blue-600 via-cyan-600 to-teal-600'
};

const LABELS: Record<string, string> = {
  'AI Marketing': 'AI WORKFLOWS',
  'Meta Ads': 'CREATIVE TESTING',
  'Google Ads': 'SEARCH INTENT',
  'Automation': 'AUTOMATION',
  'Tracking & Analytics': 'TRACKING',
  'SEO': 'SEO GROWTH',
  'Marketing': 'GROWTH'
};

export default function BlogCover({ category, title, large = false, cover, eager = false }: { category: string; title?: string; large?: boolean; cover?: string; eager?: boolean }) {
  if (cover) return <img src={cover} alt={title || category} width={1600} height={900} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />;
  const label = LABELS[category] || category.toUpperCase();
  return (
    <div className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${GRADIENTS[category] || GRADIENTS['Marketing']}`}>
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-44 w-44 rounded-full bg-black/25 blur-2xl" />
      <svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="coverLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={80 + i * 80} y1="0" x2={80 + i * 80} y2="360" stroke="#ffffff" strokeOpacity="0.08" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={60 + i * 60} x2="800" y2={60 + i * 60} stroke="#ffffff" strokeOpacity="0.08" />
        ))}
        {[70, 110, 88, 150, 128, 190, 235].map((h, i) => (
          <rect key={i} x={430 + i * 46} y={320 - h} width="28" height={h} rx="8" fill="#ffffff" opacity={0.14 + i * 0.07} />
        ))}
        <path d="M40 300 C150 285, 210 240, 300 248 S470 180, 560 150 S720 70, 780 42" fill="none" stroke="url(#coverLine)" strokeWidth="7" strokeLinecap="round" />
        {[[300,248],[560,150],[780,42]].map(([x,y],i)=>(
          <g key={i}><circle cx={x} cy={y} r="17" fill="#ffffff" opacity="0.18"/><circle cx={x} cy={y} r="7" fill="#ffffff"/></g>
        ))}
        <circle cx="665" cy="88" r="52" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
        <circle cx="665" cy="88" r="34" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" />
        <circle cx="665" cy="88" r="10" fill="#fde68a" />
        <path d="M665 88 L725 28" stroke="#fde68a" strokeWidth="6" strokeLinecap="round" />
        <path d="M725 28 l-24 2 10 22 z" fill="#fde68a" />
      </svg>
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        <span className="w-fit rounded-full bg-black/30 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur">{category}</span>
        <div>
          <p className={`${large ? 'text-3xl md:text-5xl' : 'text-xl md:text-2xl'} font-black tracking-tight text-white drop-shadow-lg`}>{label}</p>
          {large && title && <p className="mt-2 max-w-xl text-sm font-semibold text-white/85 line-clamp-2">{title}</p>}
          <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-widest text-white/80">tauhid.me/blog</p>
        </div>
      </div>
    </div>
  );
}
