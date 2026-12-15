"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Info,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  BUSINESS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from "@/lib/business-data";
import { IllustrativeBadge } from "./IllustrativeBadge";

export function ProjectGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div>
      {/* Illustrative Notice Banner */}
      <div className="mb-8 flex items-start gap-3 rounded-xl border border-borewell/25 bg-borewell-light/60 p-4 text-sm text-navy">
        <Info className="h-5 w-5 text-borewell shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Gallery Notice:</strong> The visuals below are clearly labelled
          illustrative representations of borewell drilling equipment and site
          operations. Genuine Raithu Mithra Borewells site photographs will
          replace these placeholders as supplied by the business owner.
        </p>
      </div>

      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Project gallery categories"
        className="mb-8 flex flex-wrap items-center gap-2.5"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? GALLERY_ITEMS.length
              : GALLERY_ITEMS.filter((i) => i.category === category).length;
          const active = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                active
                  ? "bg-navy text-white shadow-sm"
                  : "border border-industrial-border bg-white text-slate-700 hover:border-borewell hover:text-navy"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-industrial-bg text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-industrial-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-borewell"
              aria-label={`Open larger view of ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {item.isIllustrative && (
                <IllustrativeBadge className="absolute left-3 top-3" />
              )}

              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-navy shadow-sm opacity-90 group-hover:bg-accent group-hover:text-white transition-colors">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>

              <span className="absolute bottom-3 left-3 rounded-md bg-borewell px-2.5 py-1 text-xs font-bold text-white">
                {item.category}
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.caption}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-forest">
                {item.applicationNote}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-industrial-border pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="text-sm font-bold text-borewell hover:text-navy transition-colors"
                >
                  View Full Image
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-white hover:bg-accent-hover transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-industrial-border px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-borewell-light px-2.5 py-1 text-xs font-bold text-navy">
                  {activeItem.category}
                </span>
                {activeItem.isIllustrative && <IllustrativeBadge />}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-industrial-bg hover:text-navy transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-slate-900">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous project image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-navy shadow-lg hover:bg-accent hover:text-white transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next project image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-navy shadow-lg hover:bg-accent hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-navy">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {activeItem.caption}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {BUSINESS.illustrativeNotice}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BUSINESS.phone}</span>
                  </a>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
