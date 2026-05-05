"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import type { GalleryCategory } from "@/types";

const categories: { value: GalleryCategory; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "walk-in", label: "Walk-in Closets" },
  { value: "reach-in", label: "Reach-in Closets" },
  { value: "wardrobe", label: "Fitted Wardrobes" },
  { value: "dressing-room", label: "Dressing Rooms" },
];

const ITEMS_PER_PAGE = 8;

export function GalleryClientPage() {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [page, setPage] = useState(1);
  // lightbox: { itemIdx, albumIdx }
  const [lightbox, setLightbox] = useState<{ itemIdx: number; albumIdx: number } | null>(null);

  const filtered = useMemo(
    () => (category === "all" ? galleryItems : galleryItems.filter((g) => g.category === category)),
    [category]
  );
  const visible = filtered.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = visible.length < filtered.length;

  // Lightbox helpers
  const openLightbox = (itemIdx: number) => setLightbox({ itemIdx, albumIdx: 0 });
  const closeLightbox = () => setLightbox(null);

  const lbItem = lightbox !== null ? visible[lightbox.itemIdx] : null;
  const lbAlbum = lbItem?.album ?? [];

  const prevAlbum = () =>
    lightbox && setLightbox({ ...lightbox, albumIdx: Math.max(0, lightbox.albumIdx - 1) });
  const nextAlbum = () =>
    lightbox && setLightbox({ ...lightbox, albumIdx: Math.min(lbAlbum.length - 1, lightbox.albumIdx + 1) });

  const prevItem = () =>
    lightbox && lightbox.itemIdx > 0 && setLightbox({ itemIdx: lightbox.itemIdx - 1, albumIdx: 0 });
  const nextItem = () =>
    lightbox && lightbox.itemIdx < visible.length - 1 && setLightbox({ itemIdx: lightbox.itemIdx + 1, albumIdx: 0 });

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <div className="bg-brand-espresso text-brand-cream pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-accent-clay block mb-3">
              Our Portfolio
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
              Closets That{" "}
              <em className="not-italic text-accent-clay">Transform</em>
            </h1>
            <p className="font-body text-brand-cream/55 max-w-xl text-lg leading-relaxed">
              Every project is unique. Click any image to explore the full photo album for that closet.
            </p>
          </motion.div>
        </div>
      </div>

      <Section background="cream" spacing="lg">
        {/* ── Filter bar ───────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2 mb-10 items-center">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => { setCategory(cat.value); setPage(1); }}
              className={`font-body text-sm font-medium px-5 py-2.5 border transition-all duration-200 ${
                category === cat.value
                  ? "bg-brand-espresso text-brand-cream border-brand-espresso"
                  : "bg-white text-brand-espresso border-brand-sand hover:border-brand-espresso"
              }`}
            >
              {cat.label}
            </button>
          ))}
          <span className="ml-auto font-body text-xs text-brand-espresso/35">
            {filtered.length} projects
          </span>
        </div>

        {/* ── Masonry grid ─────────────────────────────────────────── */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3">
          <AnimatePresence>
            {visible.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="break-inside-avoid mb-3 group relative cursor-pointer"
                onClick={() => openLightbox(idx)}
              >
                <div className="relative overflow-hidden shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-brand-espresso/0 group-hover:bg-brand-espresso/55 transition-all duration-300 flex flex-col items-center justify-center gap-2">
                    <ZoomIn className="h-7 w-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="font-body text-xs text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.album.length} photos
                    </span>
                  </div>

                  {/* Album count badge */}
                  <div className="absolute top-3 right-3 bg-brand-espresso/75 backdrop-blur-sm px-2 py-1">
                    <span className="font-body text-[10px] font-semibold text-white">
                      {item.album.length} photos
                    </span>
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-brand-espresso/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-body font-semibold text-white text-sm">{item.title}</p>
                    {item.location && (
                      <p className="font-body text-white/55 text-xs flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ── Load more ─────────────────────────────────────────────── */}
        {hasMore && (
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" onClick={() => setPage((p) => p + 1)}>
              Load More Projects
            </Button>
          </div>
        )}

        {visible.length === 0 && (
          <div className="text-center py-24">
            <p className="font-display text-2xl text-brand-espresso/25">No projects yet</p>
            <p className="font-body text-sm text-brand-espresso/20 mt-2">
              Check back soon or select another category
            </p>
          </div>
        )}
      </Section>

      {/* ── Album Lightbox ────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox !== null && lbItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
            onClick={closeLightbox}
          >
            {/* ── Top bar ── */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display font-bold text-white text-lg leading-tight">
                  {lbItem.title}
                </h3>
                <div className="flex items-center gap-4 mt-0.5">
                  {lbItem.location && (
                    <span className="font-body text-xs text-white/40 flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {lbItem.location}
                    </span>
                  )}
                  {lbItem.completedDate && (
                    <span className="font-body text-xs text-white/40 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {lbItem.completedDate}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-body text-xs text-white/35">
                  Photo {lightbox.albumIdx + 1} of {lbAlbum.length}
                </span>
                <button
                  onClick={closeLightbox}
                  className="h-9 w-9 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* ── Main image area ── */}
            <div
              className="flex-1 flex items-center justify-center px-4 py-4 min-h-0 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Prev / Next album photo */}
              {lightbox.albumIdx > 0 && (
                <button
                  onClick={prevAlbum}
                  className="absolute left-4 z-10 h-12 w-12 flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lightbox.itemIdx}-${lightbox.albumIdx}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-full max-w-5xl mx-auto"
                  style={{ maxHeight: "calc(100vh - 220px)" }}
                >
                  <div className="relative" style={{ aspectRatio: "16/10" }}>
                    <Image
                      src={lbAlbum[lightbox.albumIdx].url}
                      alt={lbAlbum[lightbox.albumIdx].caption ?? lbItem.title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1280px) 100vw, 1280px"
                      priority
                    />
                  </div>
                  {lbAlbum[lightbox.albumIdx].caption && (
                    <p className="font-body text-center text-sm text-white/45 mt-3">
                      {lbAlbum[lightbox.albumIdx].caption}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>

              {lightbox.albumIdx < lbAlbum.length - 1 && (
                <button
                  onClick={nextAlbum}
                  className="absolute right-4 z-10 h-12 w-12 flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}
            </div>

            {/* ── Album thumbnail strip ── */}
            <div
              className="shrink-0 border-t border-white/10 px-4 py-3"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Album thumbnails */}
              <div className="flex gap-2 justify-center overflow-x-auto pb-1 scrollbar-hide">
                {lbAlbum.map((img, ai) => (
                  <button
                    key={ai}
                    onClick={() => setLightbox({ ...lightbox, albumIdx: ai })}
                    className={`relative shrink-0 overflow-hidden transition-all duration-200 ${
                      ai === lightbox.albumIdx
                        ? "ring-2 ring-accent-clay opacity-100"
                        : "opacity-40 hover:opacity-70"
                    }`}
                    style={{ width: 80, height: 54 }}
                  >
                    <Image
                      src={img.url}
                      alt={img.caption ?? `Photo ${ai + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>

              {/* Project prev / next */}
              <div className="flex items-center justify-between mt-3 max-w-5xl mx-auto">
                <button
                  onClick={prevItem}
                  disabled={lightbox.itemIdx === 0}
                  className="flex items-center gap-2 font-body text-xs text-white/35 hover:text-white/70 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous project
                </button>
                <span className="font-body text-[11px] text-white/25">
                  Project {lightbox.itemIdx + 1} of {visible.length}
                </span>
                <button
                  onClick={nextItem}
                  disabled={lightbox.itemIdx === visible.length - 1}
                  className="flex items-center gap-2 font-body text-xs text-white/35 hover:text-white/70 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                >
                  Next project <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
