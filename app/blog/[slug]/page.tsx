import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BlogContent from '@/components/BlogContent';
import BlogCover from '@/components/BlogCover';
import { getAllPosts, getPostBySlug, formatDate, extractFaqs } from '@/lib/blog';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `https://www.tauhid.me/blog/${post.slug}`;
  return {
    title: `${post.title} | tauhid.me`,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: 'Md. Tauhidul Islam Tuhin', url: 'https://www.tauhid.me/about' }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: 'tauhid.me',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: ['Md. Tauhidul Islam Tuhin'],
      tags: post.keywords,
      images: [{ url: post.cover || '/images/tuhin-portrait-office-dark.jpg', width: 1600, height: 900, alt: post.title }]
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.cover || '/images/tuhin-portrait-office-dark.jpg']
    }
  };
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  'AI Marketing': 'from-blue-600 via-indigo-600 to-violet-700',
  'Meta Ads': 'from-sky-500 via-blue-600 to-indigo-700',
  'Google Ads': 'from-emerald-500 via-teal-600 to-cyan-700',
  'Automation': 'from-violet-600 via-purple-600 to-fuchsia-700',
  'Tracking & Analytics': 'from-amber-500 via-orange-600 to-rose-600',
  'SEO': 'from-lime-500 via-emerald-600 to-teal-700',
  'Marketing': 'from-blue-600 via-cyan-600 to-teal-600'
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const url = `https://www.tauhid.me/blog/${post.slug}`;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { '@type': 'Person', name: 'Md. Tauhidul Islam Tuhin', url: 'https://www.tauhid.me/about', sameAs: ['https://www.facebook.com/mdtauhidulislamtuhinn', 'https://www.linkedin.com/in/mdtauhidulislamtuhin/', 'https://maps.app.goo.gl/zSZntDwCBsDPUmBFA'] },
    publisher: { '@type': 'Person', name: 'Md. Tauhidul Islam Tuhin', url: 'https://www.tauhid.me', image: 'https://www.tauhid.me/images/tuhin-avatar.webp' },
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: post.keywords.join(', '),
    articleSection: post.category,
    image: [{ '@type': 'ImageObject', url: `https://www.tauhid.me${post.cover || '/images/tuhin-portrait-office-dark.jpg'}`, width: 1600, height: 900, caption: post.title }]
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tauhid.me' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.tauhid.me/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url }
    ]
  };

  const faqs = extractFaqs(post.content);
  const faqLd =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer }
          }))
        }
      : null;

  return (
    <main className="min-h-screen bg-[#030712]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {faqLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      )}
      <Navbar />

      <article className="relative px-6 pt-36 pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <a href="/" className="hover:text-blue-300">Home</a>
            <span className="mx-2">/</span>
            <a href="/blog" className="hover:text-blue-300">Blog</a>
            <span className="mx-2">/</span>
            <span className="text-slate-300">{post.category}</span>
          </nav>

          <span className="mt-8 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-300">
            {post.category}
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-black tracking-tight text-white leading-[1.12]">{post.title}</h1>
          <p className="mt-5 text-lg text-slate-400 leading-relaxed">{post.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-white/10 py-5">
            <img src="/images/tuhin-avatar.webp" alt="Md. Tauhidul Islam Tuhin" width={192} height={256} loading="lazy" decoding="async" className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-500/40" />
            <div>
              <p className="font-bold text-white"><a href="/about" className="hover:text-blue-300">Md. Tauhidul Islam Tuhin</a></p>
              <p className="text-sm text-slate-500">AI-Driven Marketing Expert &amp; Operations Manager</p>
            </div>
            <span className="ml-auto font-mono text-sm text-slate-500">{formatDate(post.date)} · {post.readingMinutes} min read</span>
          </div>

          <div className="relative mt-10 h-56 md:h-72 overflow-hidden rounded-3xl">
            <BlogCover category={post.category} title={post.title} cover={post.cover} large eager />
          </div>

          <div className="mt-4">
            <BlogContent content={post.content} />
          </div>

          {post.keywords.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-2">
              {post.keywords.map((k) => (
                <span key={k} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-slate-400">{k}</span>
              ))}
            </div>
          )}

          <div className="mt-14 rounded-3xl border border-blue-500/25 bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-violet-600/15 p-8 text-center">
            <h2 className="text-2xl font-extrabold text-white">Want this working in your business?</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              I help brands scale with AI-driven marketing, paid ads and automation systems that run smoothly every day.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="/services/ai-marketing-automation" className="rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-500">AI Marketing Automation</a>
              <a href="/#contact" className="rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:border-blue-400 hover:text-blue-300">Talk to me</a>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-extrabold text-white">More from the blog</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <a key={p.slug} href={`/blog/${p.slug}`} className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-blue-500/40">
                  <span className="font-mono text-xs text-slate-500">{formatDate(p.date)} · {p.category}</span>
                  <h3 className="mt-3 font-extrabold text-white leading-snug group-hover:text-blue-300 transition-colors">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
