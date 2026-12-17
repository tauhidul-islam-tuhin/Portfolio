"use client";

import React, { useMemo, useState } from "react";
import { Expand, Play, X } from "lucide-react";
import type { ServiceVisual } from "@/lib/service-visuals";

const filters = [
  { id: "all", label: "All Results" },
  { id: "screenshot", label: "Result Screenshots" },
  { id: "video", label: "Videos" },
  { id: "visual", label: "Work Visuals" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function matches(visual: ServiceVisual, filter: FilterId) {
  if (filter === "all") return true;
  if (filter === "video") return visual.type === "video";
  if (filter === "screenshot")
    return visual.type === "image" && /screenshot/i.test(visual.badge);
  return visual.type === "image" && !/screenshot/i.test(visual.badge);
}

export default function PortfolioGallery({
  visuals,
  serviceTitle,
}: {
  visuals: ServiceVisual[];
  serviceTitle: string;
}) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [active, setActive] = useState<ServiceVisual | null>(null);
  const shown = useMemo(
    () => visuals.filter((visual) => matches(visual, filter)),
    [visuals, filter],
  );

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
        {filters.map((item) => {
          const count = visuals.filter((visual) => matches(visual, item.id)).length;
          if (item.id !== "all" && count === 0) return null;
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold border transition-all ${
                selected
                  ? "bg-gradient-to-r from-primary to-blue-500 text-white border-transparent shadow-[0_8px_30px_rgba(26,115,232,0.35)]"
                  : "bg-card/70 text-muted-foreground border-border/70 hover:text-white hover:border-primary/50"
              }`}
            >
              {item.label}
              <span className={selected ? "ml-2 text-white/80" : "ml-2 text-primary"}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <p className="text-xl font-bold text-white mb-2">Results are being added</p>
          <p className="text-muted-foreground">
            New {serviceTitle} performance screenshots will appear here as campaigns deliver.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {shown.map((visual, index) => (
            <figure
              key={`${visual.src}-${visual.title}`}
              className={`group relative bg-card border border-border/60 rounded-3xl overflow-hidden hover:border-primary/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)] ${
                index === 0 && filter === "all" ? "md:col-span-2 xl:col-span-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setActive(visual)}
                className="block w-full text-left cursor-zoom-in"
                aria-label={`Open ${visual.title}`}
              >
                <div className="relative bg-black/40 overflow-hidden">
                  {visual.type === "video" ? (
                    <>
                      <img
                        src={visual.poster}
                        alt={visual.title}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-black/55 backdrop-blur border border-white/25 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                          <Play className="w-7 h-7 fill-current ml-1" />
                        </span>
                      </span>
                    </>
                  ) : (
                    <img
                      src={visual.src}
                      alt={visual.title}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  )}
                  <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                  <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider text-white bg-primary/90 backdrop-blur px-3 py-1.5 rounded-full shadow-lg">
                    {visual.badge}
                  </span>
                  <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
              <figcaption className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {visual.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {visual.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <figure
            className="w-full max-w-6xl max-h-full overflow-auto rounded-3xl bg-card border border-white/10 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {active.type === "video" ? (
              <video
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full max-h-[76vh] bg-black object-contain"
              />
            ) : (
              <img
                src={active.src}
                alt={active.title}
                className="w-full max-h-[76vh] bg-black object-contain"
              />
            )}
            <figcaption className="p-6 sm:p-8">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/25 px-3 py-1.5 rounded-full mb-3">
                {active.badge}
              </span>
              <h3 className="text-2xl font-bold text-white mb-2">{active.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{active.caption}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
