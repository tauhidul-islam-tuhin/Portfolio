import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Bot,
  Globe,
  Mail,
  Search,
  Share2,
  Activity,
  ShoppingCart,
  TrendingUp,
  Layers,
  Store,
  MonitorSmartphone,
  Music2,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, servicesData } from "@/lib/services-data";
import { serviceVisuals } from "@/lib/service-visuals";

const iconMap = {
  Bot,
  Globe,
  Mail,
  Search,
  Share2,
  Activity,
  ShoppingCart,
  TrendingUp,
  Layers,
  Store,
  MonitorSmartphone,
  Music2,
};

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} Services | Tauhidul Islam Tuhin`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} | tauhid.me`, description: service.description, url: `https://www.tauhid.me/services/${service.slug}`, type: 'website' as const },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.iconName];
  const visuals = serviceVisuals[service.slug] ?? [];
  const previewVisuals = visuals.slice(0, 6);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />

      <main className="pt-24 pb-24">
        {/* Hero / Header */}
        <section className="relative pt-6 pb-20 border-b border-border/50 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(26,115,232,0.22)_0%,transparent_65%)] pointer-events-none" />
          <div className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-amber-500/[0.07] blur-[120px] pointer-events-none" />
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Services
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                    Specialized Service
                  </span>
                </div>

                <h1 className="text-4xl sm:text-6xl break-words xl:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-5">
                  {service.title}
                </h1>
                <p className="text-xl sm:text-2xl text-blue-300/90 font-semibold mb-6 leading-snug">
                  {service.tagline}
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-9">
                  {service.overview}
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="h-12 px-7 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-[0_0_25px_rgba(217,119,6,0.25)]"
                    asChild
                  >
                    <Link href="/#contact">
                      Book a Free Consultation
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-7 border-border hover:bg-card hover:text-white"
                    asChild
                  >
                    <a href="#service-portfolio">View Case Studies</a>
                  </Button>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
                  <span><strong className="text-white font-bold">4,500+</strong> projects completed</span>
                  <span><strong className="text-white font-bold">6+ years</strong> experience</span>
                  <span><strong className="text-white font-bold">15+</strong> countries served</span>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm sm:max-w-md">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary/40 via-blue-500/20 to-amber-500/30 blur-xl opacity-75"></div>
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-card/60 backdrop-blur-sm shadow-2xl">
                    <img
                      src="/images/service-hero-portrait.jpg"
                      alt="Md. Tauhidul Islam Tuhin"
                      className="w-full h-auto object-cover aspect-[4/4.6]"
                    />
                    <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/55 backdrop-blur-md border border-white/10 px-4 py-3">
                      <p className="text-white font-bold text-sm">Md. Tauhidul Islam Tuhin</p>
                      <p className="text-blue-300 text-xs font-medium">AI-Driven Marketing Expert &amp; Automation Specialist</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-16 border-b border-border/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">
              Deliverables
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-10 tracking-tight">
              What&apos;s Included in {service.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card/80 border border-border/60 rounded-2xl p-6 flex items-start gap-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-white font-medium leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="py-16 border-b border-border/50 bg-card/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">
              Execution Framework
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-10 tracking-tight">
              How We Drive Results
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="bg-card border border-border/50 rounded-2xl p-7 relative overflow-hidden hover:border-primary/40 transition-colors"
                >
                  <span className="text-3xl font-extrabold text-primary/25 block mb-3">
                    {step.step}
                  </span>
                  <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Portfolio — real screenshots, videos & work visuals */}
        {true && (
          <section className="py-16 border-b border-border/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <div className="flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Visual Portfolio</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
                {service.title} — Results You Can See
              </h3>
              <p className="text-muted-foreground max-w-2xl mb-10">
                Real campaign screenshots, account videos and work visuals from
                this service line.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {previewVisuals.map((visual) => (
                  <figure
                    key={visual.src}
                    className="group bg-card border border-border/60 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-1"
                  >
                    <div className="relative bg-black/40">
                      {visual.type === "video" ? (
                        <video
                          src={visual.src}
                          poster={visual.poster}
                          controls
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="w-full aspect-video object-cover"
                        />
                      ) : (
                        <img
                          src={visual.src}
                          alt={visual.title}
                          loading="lazy"
                          className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      )}
                      <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider text-white bg-primary/90 backdrop-blur px-3 py-1.5 rounded-full shadow-lg">
                        {visual.badge}
                      </span>
                    </div>
                    <figcaption className="p-6">
                      <h4 className="text-lg font-bold text-white mb-2">
                        {visual.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {visual.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {visuals.length === 0 && (
                <div className="rounded-3xl border border-dashed border-border bg-card/50 px-6 py-14 text-center">
                  <p className="text-xl font-bold text-white mb-2">Results are being added</p>
                  <p className="text-muted-foreground">New performance screenshots will appear here as campaigns deliver.</p>
                </div>
              )}

              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  className="h-12 px-9 py-3.5 bg-gradient-to-r from-primary to-blue-500 hover:from-blue-500 hover:to-primary text-white border-0 shadow-[0_12px_35px_rgba(26,115,232,0.35)]"
                  asChild
                >
                  <Link href={`/services/${service.slug}/portfolio`}>
                    See More{visuals.length > 6 ? ` (${visuals.length} Results)` : " Portfolio"}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <p className="mt-3 text-sm text-muted-foreground">
                  Showing {previewVisuals.length} of {visuals.length} portfolio items
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Service Portfolio / Case Studies */}
        {service.portfolio.length > 0 && (
        <section id="service-portfolio" className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Service Portfolio</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-white mb-10">
              Proven {service.title} Case Studies
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.portfolio.map((project, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border/60 rounded-2xl p-7 hover:border-primary/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full mb-4">
                      {project.clientType}
                    </span>
                    <h4 className="text-xl font-bold text-white mb-4">
                      {project.title}
                    </h4>

                    <div className="space-y-3 text-sm mb-6">
                      <div>
                        <span className="text-white font-semibold">Challenge: </span>
                        <span className="text-muted-foreground">{project.challenge}</span>
                      </div>
                      <div>
                        <span className="text-white font-semibold">Solution: </span>
                        <span className="text-muted-foreground">{project.solution}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-5 border-t border-border/50">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="bg-background/70 rounded-lg p-3 text-center border border-border/40">
                        <div className="text-lg sm:text-xl font-bold text-primary">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            
            {/* FAQ + schema */}
            {(() => {
              const faqs = [
                { q: `What does your ${service.title} service include?`, a: service.description },
                { q: `How fast can we start with ${service.title}?`, a: "After a free audit call, most projects start within 2-3 business days. I send a simple access guide, set up tracking first, then launch." },
                { q: "How much does it cost?", a: "Pricing depends on scope and ad budget. Message me on WhatsApp with your website and goal for a clear quote before we start — no hidden fees." },
                { q: "Do you work with international clients?", a: "Yes — most clients are in the US, UK, Australia and Europe. You get weekly written reports and can reach me on WhatsApp across time zones." },
                { q: "How do you report results?", a: "Weekly plain-language reports: spend, results, what we tested, and next steps. You always know what your money is doing." },
              ];
              const schema = { "@context": "https://schema.org", "@graph": [
                { "@type": "Service", name: service.title, description: service.description, provider: { "@type": "Person", name: "Md. Tauhidul Islam Tuhin", url: "https://www.tauhid.me" }, areaServed: "Worldwide", url: `https://www.tauhid.me/services/${service.slug}` },
                { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
              ]};
              return (
                <div className="mt-16">
                  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">{service.title} — FAQ</h3>
                  <div className="space-y-4">
                    {faqs.map((f) => (
                      <details key={f.q} className="rounded-2xl border border-border/60 bg-card/60 p-6 open:border-amber-500/50">
                        <summary className="cursor-pointer list-none font-bold text-white marker:hidden">{f.q}</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Bottom CTA */}
            <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary/15 via-card to-amber-500/10 border border-primary/30 p-8 sm:p-10 text-center">
              <h4 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Ready to Scale With {service.title}?
              </h4>
              <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                Let&apos;s audit your current setup and build a tailored growth roadmap for your business.
              </p>
              <Button
                size="lg"
                className="h-12 px-8 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0"
                asChild
              >
                <Link href="/#contact">
                  Get Your Free Audit
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
