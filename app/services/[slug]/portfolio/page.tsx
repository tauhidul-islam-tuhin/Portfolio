import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Images,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PortfolioGallery from "@/components/PortfolioGallery";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, servicesData } from "@/lib/services-data";
import { serviceVisuals } from "@/lib/service-visuals";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} Portfolio & Results | Md. Tauhidul Islam Tuhin`,
    description: `Real ${service.title} campaign screenshots, performance results and work visuals by Md. Tauhidul Islam Tuhin.`,
    alternates: {
      canonical: `https://www.tauhid.me/services/${service.slug}/portfolio`,
    },
  };
}

export default async function ServicePortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const visuals = serviceVisuals[service.slug] ?? [];
  const screenshotCount = visuals.filter((visual) =>
    /screenshot/i.test(visual.badge),
  ).length;
  const videoCount = visuals.filter((visual) => visual.type === "video").length;
  const otherServices = servicesData.filter((item) => item.slug !== service.slug);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main className="pt-24 pb-24">
        <section className="relative overflow-hidden border-b border-border/50 pt-8 pb-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_15%_0%,rgba(26,115,232,0.28)_0%,transparent_65%)] pointer-events-none" />
          <div className="absolute -top-36 right-0 w-[560px] h-[560px] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-amber-500/[0.08] blur-[120px] pointer-events-none" />
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-9"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to {service.title}
            </Link>

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary mb-6">
                <Sparkles className="w-4 h-4" />
                Full Visual Portfolio
              </div>
              <h1 className="text-4xl sm:text-6xl break-words xl:text-7xl font-extrabold text-white tracking-tight leading-[1.04] mb-6">
                {service.title}
                <span className="block bg-gradient-to-r from-primary via-blue-400 to-amber-400 bg-clip-text text-transparent">
                  Results Gallery
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                Every result screenshot, campaign video and work visual for this
                service — click any card to view it full size.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-3xl">
              <div className="rounded-2xl border border-border/60 bg-card/70 backdrop-blur px-6 py-5">
                <Images className="w-6 h-6 text-primary mb-3" />
                <p className="text-3xl font-extrabold text-white">{visuals.length}</p>
                <p className="text-sm text-muted-foreground">Portfolio items</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/70 backdrop-blur px-6 py-5">
                <BadgeCheck className="w-6 h-6 text-emerald-400 mb-3" />
                <p className="text-3xl font-extrabold text-white">{screenshotCount}</p>
                <p className="text-sm text-muted-foreground">Real screenshots</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/70 backdrop-blur px-6 py-5">
                <PlayCircle className="w-6 h-6 text-amber-400 mb-3" />
                <p className="text-3xl font-extrabold text-white">{videoCount}</p>
                <p className="text-sm text-muted-foreground">Campaign videos</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <PortfolioGallery visuals={visuals} serviceTitle={service.title} />

            <div className="mt-20 rounded-3xl bg-gradient-to-r from-primary/15 via-card to-amber-500/10 border border-primary/30 p-8 sm:p-12 text-center relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                  Want Results Like These?
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                  Let&apos;s audit your {service.title} setup and build a growth
                  roadmap around your numbers.
                </p>
                <Button
                  size="lg"
                  className="h-12 px-8 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-[0_0_30px_rgba(217,119,6,0.25)]"
                  asChild
                >
                  <Link href="/#contact">
                    Get Your Free Audit
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-xl font-bold text-white mb-5">Explore Other Portfolios</h2>
              <div className="flex flex-wrap gap-2.5">
                {otherServices.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}/portfolio`}
                    className="rounded-full border border-border/70 bg-card/60 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-white hover:border-primary/50 transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
