import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, CalendarCheck } from "lucide-react";
import { getAllPosts, formatDate } from "@/lib/blog";
import BlogCover from "@/components/BlogCover";

const proof = [
  { img: "/images/portfolio/meta-ads-roas-531-bravura.png", label: "Meta Ads · 5.31x ROAS · $49,610 Sales" },
  { img: "/images/portfolio/google-ads-roas-4513.jpg", label: "Google Ads · 4,513% ROAS" },
  { img: "/images/portfolio/shopping-pmax-roas-3905.jpg", label: "Performance Max · 3,905% ROAS" },
  { img: "/images/portfolio/google-ads-roas-3492-dec2026.jpg", label: "Google Ads · 3,492% ROAS" },
  { img: "/images/portfolio/meta-ads-whatsapp-leads-847-dec2026.jpg", label: "Meta Ads · 847 WhatsApp Leads" },
  { img: "/images/portfolio/meta-ads-roas.jpg", label: "Meta Ads · ROAS Growth" },
  { img: "/images/portfolio/google-ads-roas-517-dec2026.jpg", label: "Google Ads · 517% ROAS" },
];

export function ProofStrip() {
  return (
    <section className="relative overflow-hidden border-b border-border/50 py-10">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        Real client results — not stock photos
      </p>
      <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max gap-5 pr-5" style={{ animationDuration: "55s" }}>
          {[...proof, ...proof].map((p, i) => (
            <figure key={i} className="w-72 shrink-0 overflow-hidden rounded-2xl border border-border/60 bg-card/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.label} loading="lazy" className="h-40 w-full object-cover object-top" />
              <figcaption className="px-4 py-3 text-sm font-semibold">{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestBlog() {
  const posts = getAllPosts().slice(0, 4);
  if (!posts.length) return null;
  return (
    <section className="relative py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">From the blog</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Latest marketing &amp; earning guides</h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-amber-500 hover:gap-3 transition-all">
            All articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-3xl border border-border/60 bg-card/60 transition hover:-translate-y-1 hover:border-amber-500/50">
              <div className="relative h-36 overflow-hidden"><BlogCover category={post.category} title={post.title} cover={post.cover} /></div>
              <div className="p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{post.category} · {formatDate(post.date)} · {post.readingMinutes} min read</p>
                <h3 className="mt-2 text-base font-bold leading-snug group-hover:text-amber-400">{post.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export const faqs = [
  { q: "How much does it cost to work with you?", a: "It depends on scope — a tracking setup is a one-time project, while ads management is monthly. Message me on WhatsApp with your website and goal, and I will give you a clear quote before we start. No hidden fees." },
  { q: "How fast will I see results from ads?", a: "Tracking and account structure fixes show impact within days. For sales campaigns, most clients see a clear direction in 2-4 weeks of testing — I report what is working and what is not, every week." },
  { q: "Do you work with businesses outside Bangladesh?", a: "Yes. Most of my clients are in the US, UK, Australia and Europe. We communicate on WhatsApp and calls across time zones, with written updates you can check anytime." },
  { q: "What do you need from me to start?", a: "Access to your ad accounts and website (I send a simple step-by-step guide), your product/service details, and your monthly budget range. I handle the technical setup from there." },
  { q: "Can you fix my tracking (Pixel, GTM, GA4)?", a: "Yes — server-side tracking with Meta CAPI, Google Ads enhanced conversions, GTM and GA4 is one of my core services, so your ads optimize on real purchase data, not guesses." },
];

export function Faq() {
  return (
    <section className="relative border-t border-border/50 py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">FAQ</p>
        <h2 className="mt-2 text-center text-3xl font-bold sm:text-4xl">Questions clients ask me</h2>
        <div className="mt-10 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border/60 bg-card/60 p-6 open:border-amber-500/50">
              <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.tauhid.me/#person",
        name: "Md. Tauhidul Islam Tuhin",
        url: "https://www.tauhid.me",
        image: "https://www.tauhid.me/images/tuhin-portrait-office-dark.jpg",
        jobTitle: "AI-Driven Marketing Expert & Automation Specialist",
        email: "tauhidadexpert@gmail.com",
        sameAs: ["https://www.facebook.com/mdtauhidulislamtuhinn", "https://www.linkedin.com/in/mdtauhidulislamtuhin/", "https://maps.app.goo.gl/zSZntDwCBsDPUmBFA"],
        knowsAbout: ["Google Ads", "Meta Ads", "Server-Side Tracking", "Marketing Automation", "AI Marketing"],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.tauhid.me/#service",
        name: "Tauhidul Islam Tuhin — Digital Marketing Services",
        url: "https://www.tauhid.me",
        founder: { "@id": "https://www.tauhid.me/#person" },
        areaServed: "Worldwide",
        priceRange: "$$",
        telephone: "+8801791997966",
        email: "tauhidadexpert@gmail.com",
        address: { "@type": "PostalAddress", addressCountry: "BD" },
        geo: { "@type": "GeoCoordinates", latitude: 23.7788761, longitude: 90.4047181 },
        hasMap: "https://maps.app.goo.gl/zSZntDwCBsDPUmBFA",
        sameAs: ["https://www.facebook.com/mdtauhidulislamtuhinn", "https://www.linkedin.com/in/mdtauhidulislamtuhin/", "https://maps.app.goo.gl/zSZntDwCBsDPUmBFA"],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.tauhid.me/#website",
        name: "tauhid.me",
        alternateName: "Md. Tauhidul Islam Tuhin",
        url: "https://www.tauhid.me",
        publisher: { "@id": "https://www.tauhid.me/#person" },
        inLanguage: "en",
      },
      {
        "@type": "SiteNavigationElement",
        name: ["Blog", "Meta Ads Campaigns", "Google Ads Management", "About", "Contact"],
        url: ["https://www.tauhid.me/blog", "https://www.tauhid.me/services/meta-ads-campaigns", "https://www.tauhid.me/services/google-ads-management", "https://www.tauhid.me/about", "https://www.tauhid.me/contact"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function StickyCta() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 md:hidden">
      <a href="https://wa.me/8801791997966?text=Hi%20Tuhin%2C%20I%20found%20your%20website%20tauhid.me%20and%20I%20want%20to%20discuss%20my%20project." target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-3 font-bold text-white shadow-lg">
        <MessageCircle className="h-5 w-5" /> WhatsApp me
      </a>
      <a href="/#contact" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-500 px-4 py-3 font-bold text-black shadow-lg">
        <CalendarCheck className="h-5 w-5" /> Free consultation
      </a>
    </div>
  );
}

export function Process() {
  const steps = [
    { n: "01", t: "Free audit & plan", d: "I review your ad accounts, tracking and funnel, then send a clear plan with expected outcomes — before you pay anything." },
    { n: "02", t: "Tracking first", d: "Pixel, CAPI, GTM and GA4 set up correctly so every taka of ad spend is measured on real purchases." },
    { n: "03", t: "Launch & test", d: "Campaigns launch with structured creative and audience tests. Winners get budget, losers get cut fast." },
    { n: "04", t: "Scale & report", d: "Weekly reports in plain language: what we spent, what it returned, and what happens next." },
  ];
  return (
    <section className="relative border-t border-border/50 py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">How I work</p>
        <h2 className="mt-2 text-center text-3xl font-bold sm:text-4xl">A clear process, no guesswork</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-3xl border border-border/60 bg-card/60 p-6 transition hover:-translate-y-1 hover:border-amber-500/50">
              <p className="text-4xl font-black text-amber-500/80">{s.n}</p>
              <h3 className="mt-3 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="https://wa.me/8801791997966?text=Hi%20Tuhin%2C%20I%20want%20a%20free%20audit%20of%20my%20ads." target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-500 px-6 py-3 font-bold text-white">Get my free audit on WhatsApp</a>
          <a href="/#results" className="rounded-full border border-border px-6 py-3 font-bold">See client results</a>
        </div>
      </div>
    </section>
  );
}
