import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getAllPosts, formatDate } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog — AI Marketing, Paid Ads & Automation Insights | Md. Tauhidul Islam Tuhin',
  description:
    'Daily practical insights on AI-driven marketing, Meta Ads, Google Ads, marketing automation and server-side tracking — written by Md. Tauhidul Islam Tuhin, AI-Driven Marketing Expert.',
  keywords: ['AI marketing blog', 'Meta Ads tips', 'Google Ads insights', 'marketing automation', 'AI workflows for marketing'],
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog — AI Marketing, Paid Ads & Automation Insights',
    description: 'Daily practical insights on AI-driven marketing, Meta Ads, Google Ads and marketing automation.',
    url: 'https://www.tauhid.me/blog',
    siteName: 'tauhid.me',
    type: 'website',
    images: [{ url: '/images/tuhin-portrait-office-dark.jpg', alt: 'Md. Tauhidul Islam Tuhin — AI Marketing Blog' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — AI Marketing, Paid Ads & Automation Insights',
    description: 'Daily practical insights on AI-driven marketing, Meta Ads, Google Ads and marketing automation.',
    images: ['/images/tuhin-portrait-office-dark.jpg']
  }
};

const CATEGORY_GRADIENTS: Record<string, string> = {
  'AI Marketing': 'from-blue-600 via-indigo-600 to-violet-700',
  'Meta Ads': 'from-sky-500 via-blue-600 to-indigo-700',
  'Google Ads': 'from-emerald-500 via-teal-600 to-cyan-700',
  'Automation': 'from-violet-600 via-purple-600 to-fuchsia-700',
  'Tracking & Analytics': 'from-amber-500 via-orange-600 to-rose-600',
  'SEO': 'from-lime-500 via-emerald-600 to-teal-700',
  'Marketing': 'from-blue-600 via-cyan-600 to-teal-600'
};

function coverGradient(category: string): string {
  return CATEGORY_GRADIENTS[category] || CATEGORY_GRADIENTS['Marketing'];
}

export default function BlogPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'tauhid.me Blog — AI Marketing Insights',
    url: 'https://www.tauhid.me/blog',
    author: { '@type': 'Person', name: 'Md. Tauhidul Islam Tuhin', url: 'https://www.tauhid.me' },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `https://www.tauhid.me/blog/${p.slug}`,
      datePublished: p.date,
      description: p.description
    }))
  };

  return (
    <main className="min-h-screen bg-[#030712]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <section className="relative overflow-hidden pt-36 pb-16 px-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute top-40 -left-32 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl" />
          <div className="absolute top-40 -right-32 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            New post every day
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-black tracking-tight text-white">
            AI Marketing <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">Insights</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400 leading-relaxed">
            Practical, no-fluff lessons on Meta Ads, Google Ads, marketing automation and how AI makes
            day-to-day marketing smoother — from real campaign operations, published daily.
          </p>
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-slate-500">
            <a href="/" className="hover:text-blue-300">Home</a>
            <span className="mx-2">/</span>
            <span className="text-slate-300">Blog</span>
          </nav>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          {featured && (
            <a href={`/blog/${featured.slug}`} className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-blue-500/40 hover:bg-white/[0.05]">
              <div className="grid md:grid-cols-2">
                <div className={`relative min-h-64 bg-gradient-to-br ${coverGradient(featured.category)} p-8 flex flex-col justify-between overflow-hidden`}>
                  <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
                  <div className="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-black/20 blur-xl" />
                  <span className="relative w-fit rounded-full bg-black/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                    Latest · {featured.category}
                  </span>
                  <span className="relative font-mono text-sm text-white/80">{formatDate(featured.date)} · {featured.readingMinutes} min read</span>
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight group-hover:text-blue-300 transition-colors">{featured.title}</h2>
                  <p className="mt-4 text-slate-400 leading-relaxed">{featured.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-blue-400">
                    Read article
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            </a>
          )}

          {rest.length > 0 && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <a key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.05]">
                  <div className={`relative h-40 bg-gradient-to-br ${coverGradient(post.category)} p-5 flex items-start overflow-hidden`}>
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
                    <span className="relative rounded-full bg-black/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">{post.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-xs text-slate-500">{formatDate(post.date)} · {post.readingMinutes} min read</span>
                    <h3 className="mt-3 text-lg font-extrabold text-white leading-snug group-hover:text-blue-300 transition-colors">{post.title}</h3>
                    <p className="mt-3 flex-1 text-sm text-slate-400 leading-relaxed">{post.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-400">
                      Read article <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {posts.length === 0 && (
            <p className="text-center text-slate-400">First article is on its way — check back tomorrow.</p>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
