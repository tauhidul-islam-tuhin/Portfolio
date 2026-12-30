import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getAllPosts, formatDate } from '@/lib/blog';
import BlogCategoryFilter from '@/components/BlogCategoryFilter';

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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'tauhid.me Blog — AI Marketing Insights',
    url: 'https://www.tauhid.me/blog',
    author: { '@type': 'Person', name: 'Md. Tauhidul Islam Tuhin', url: 'https://www.tauhid.me/about', sameAs: ['https://www.facebook.com/mdtauhidulislamtuhinn', 'https://www.linkedin.com/in/mdtauhidulislamtuhin/'] },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `https://www.tauhid.me/blog/${p.slug}`,
      datePublished: p.date,
      description: p.description,
      image: `https://www.tauhid.me${p.cover || '/images/tuhin-portrait-office-dark.jpg'}`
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
          <BlogCategoryFilter posts={posts.map((p) => ({ slug: p.slug, title: p.title, description: p.description, category: p.category, dateLabel: formatDate(p.date), readingMinutes: p.readingMinutes, cover: p.cover }))} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
