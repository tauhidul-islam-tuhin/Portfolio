'use client';
import { useMemo, useState } from 'react';
import BlogCover from '@/components/BlogCover';

export type BlogCardPost = { slug: string; title: string; description: string; category: string; dateLabel: string; readingMinutes: number; cover?: string };

const CATEGORIES = ['All', 'Make Money', 'Marketing', 'Google Ads', 'Meta Ads', 'Conversion Tracking', 'Health', 'AI'];

export default function BlogCategoryFilter({ posts }: { posts: BlogCardPost[] }) {
  const [active, setActive] = useState('All');
  const counts = useMemo(() => {
    const m: Record<string, number> = { All: posts.length };
    posts.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [posts]);
  const visible = active === 'All' ? posts : posts.filter((p) => p.category === active);
  const [featured, ...rest] = visible;

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Blog categories">
        {CATEGORIES.map((cat) => (
          <button key={cat} role="tab" aria-selected={active === cat} onClick={() => setActive(cat)}
            className={`min-h-[44px] rounded-full border px-5 py-2.5 text-sm font-bold transition ${active === cat ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-blue-500/50 hover:text-white'}`}>
            {cat} <span className={active === cat ? 'text-blue-200' : 'text-slate-500'}>({counts[cat] || 0})</span>
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="py-16 text-center text-slate-400">No {active} articles yet — new posts are published every day, check back soon.</p>
      )}

      {featured && (
        <a href={`/blog/${featured.slug}`} className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-blue-500/40 hover:bg-white/[0.05]">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-64 overflow-hidden"><BlogCover category={featured.category} title={featured.title} cover={featured.cover} large eager /></div>
            <div className="flex flex-col justify-center p-8 md:p-10">
              <span className="mb-3 inline-flex w-fit rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue-300">{featured.category} · {featured.readingMinutes} min read</span>
              <h2 className="text-2xl font-extrabold leading-tight text-white transition-colors group-hover:text-blue-300 md:text-3xl">{featured.title}</h2>
              <p className="mt-4 leading-relaxed text-slate-400">{featured.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-bold text-blue-400">Read the full guide <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </div>
          </div>
        </a>
      )}

      {rest.length > 0 && (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <a key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.05]">
              <div className="relative h-40 overflow-hidden"><BlogCover category={post.category} title={post.title} cover={post.cover} /></div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-2 inline-flex w-fit rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-300">{post.category}</span>
                <span className="font-mono text-xs text-slate-500">{post.dateLabel} · {post.readingMinutes} min read</span>
                <h3 className="mt-3 text-lg font-extrabold leading-snug text-white transition-colors group-hover:text-blue-300">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{post.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-400">Read article <span className="transition-transform group-hover:translate-x-1">→</span></span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
