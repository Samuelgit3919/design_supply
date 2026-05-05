"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";

const transformations = [
  {
    id: 1,
    title: "Master Walk-in Closet",
    location: "Bole, Addis Ababa",
    date: "March 2025",
    before: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=1200&q=85",
    after:  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85",
    beforeLabel: "Cluttered Before",
    afterLabel: "Transformed After",
    stat: { value: "3×", label: "more storage" },
  },
  {
    id: 2,
    title: "Reach-in Bedroom Closet",
    location: "Kazanchis, Addis Ababa",
    date: "January 2025",
    before: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=1200&q=85",
    after:  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85",
    beforeLabel: "Disorganised",
    afterLabel: "Perfectly Fitted",
    stat: { value: "1 Day", label: "install time" },
  },
  {
    id: 3,
    title: "Spare Room → Dressing Suite",
    location: "CMC, Addis Ababa",
    date: "February 2025",
    before: "https://images.unsplash.com/photo-1497366754035-f200581374d3?w=1200&q=85",
    after:  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85",
    beforeLabel: "Empty Spare Room",
    afterLabel: "Dream Dressing Room",
    stat: { value: "Full", label: "room conversion" },
  },
  {
    id: 4,
    title: "Awkward Alcove Wardrobe",
    location: "Sarbet, Addis Ababa",
    date: "April 2025",
    before: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=85",
    after:  "https://images.unsplash.com/photo-1616627561839-074385245ff6?w=1200&q=85",
    beforeLabel: "Dead Space",
    afterLabel: "Smart Storage",
    stat: { value: "100%", label: "space utilised" },
  },
];

function BeforeAfterSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [position, setPosition] = useState(48);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(2, Math.min(98, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  }, [updatePosition]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  }, [updatePosition]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden shadow-warm-xl cursor-col-resize select-none aspect-[16/10]"
      onMouseMove={onMouseMove}
      onMouseUp={() => { isDragging.current = false; }}
      onMouseLeave={() => { isDragging.current = false; }}
      onTouchMove={onTouchMove}
    >
      {/* After — full width base */}
      <Image
        src={after}
        alt={afterLabel}
        fill
        unoptimized
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 55vw"
        priority
      />

      {/* Before — clip from left */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <div className="absolute inset-0" style={{ width: `${10000 / position}%`, maxWidth: "none" }}>
          <Image
            src={before}
            alt={beforeLabel}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <span className="font-body text-[11px] font-bold tracking-widest uppercase bg-brand-espresso/85 text-white px-3 py-1.5 backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>
      <div className="absolute top-4 right-4 z-10 pointer-events-none">
        <span className="font-body text-[11px] font-bold tracking-widest uppercase bg-accent-clay/95 text-white px-3 py-1.5">
          {afterLabel}
        </span>
      </div>

      {/* Drag handle */}
      <div
        className="absolute inset-y-0 z-20 flex items-center"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        onMouseDown={() => { isDragging.current = true; }}
        onTouchStart={() => {}}
      >
        <div className="w-px h-full bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
        <div className="absolute h-14 w-14 -translate-x-1/2 left-1/2 bg-white shadow-warm-xl flex items-center justify-center cursor-grab active:cursor-grabbing hover:scale-110 transition-transform">
          <GripVertical className="h-6 w-6 text-brand-espresso" />
        </div>
      </div>
    </div>
  );
}

export function TransformationsSection() {
  const [active, setActive] = useState(0);
  const current = transformations[active];

  const prev = () => setActive((a) => (a - 1 + transformations.length) % transformations.length);
  const next = () => setActive((a) => (a + 1) % transformations.length);

  // Auto-advance every 8 s
  useEffect(() => {
    const t = setInterval(next, 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <Section background="espresso" spacing="lg" id="transformations" contained={false}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <SectionHeader
          eyebrow="Real Results"
          title="Closet Transformations"
          description="Drag the handle to reveal the before and after. Every space is real — no staging, no tricks."
          titleClassName="text-brand-cream"
          className="[&>span]:text-accent-clay [&>p]:text-brand-cream/60"
        />
      </div>

      {/* Main layout */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 lg:gap-8 items-start">

          {/* Slider */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.45 }}
              >
                <BeforeAfterSlider
                  before={current.before}
                  after={current.after}
                  beforeLabel={current.beforeLabel}
                  afterLabel={current.afterLabel}
                />
              </motion.div>
            </AnimatePresence>

            {/* Slider meta + nav */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-4 text-brand-cream/50 font-body text-xs">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent-clay" />
                  {current.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-accent-clay" />
                  {current.date}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="h-9 w-9 flex items-center justify-center border border-white/20 text-white/60 hover:bg-white/10 hover:text-white transition-all"
                  aria-label="Previous transformation"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-body text-xs text-white/30 px-2">
                  {active + 1} / {transformations.length}
                </span>
                <button
                  onClick={next}
                  className="h-9 w-9 flex items-center justify-center border border-white/20 text-white/60 hover:bg-white/10 hover:text-white transition-all"
                  aria-label="Next transformation"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Drag hint */}
            <p className="font-body text-center text-xs text-brand-cream/30 mt-2 tracking-wider">
              ← DRAG THE HANDLE TO COMPARE →
            </p>
          </div>

          {/* Project list panel */}
          <div className="flex flex-col gap-3">
            {transformations.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`text-left p-5 border transition-all duration-200 ${
                  active === i
                    ? "border-accent-clay bg-white/8 shadow-warm-sm"
                    : "border-white/10 hover:border-white/25 bg-white/4"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={`font-display font-bold text-sm mb-0.5 ${
                        active === i ? "text-white" : "text-brand-cream/60"
                      }`}
                    >
                      {t.title}
                    </p>
                    <p className="font-body text-xs text-brand-cream/35">
                      {t.beforeLabel} → {t.afterLabel}
                    </p>
                  </div>
                  {/* Stat pill */}
                  <div
                    className={`shrink-0 flex flex-col items-center px-3 py-1.5 ${
                      active === i ? "bg-accent-clay" : "bg-white/10"
                    }`}
                  >
                    <span
                      className={`font-display text-sm font-bold leading-none ${
                        active === i ? "text-white" : "text-brand-cream/50"
                      }`}
                    >
                      {t.stat.value}
                    </span>
                    <span
                      className={`font-body text-[10px] leading-tight ${
                        active === i ? "text-white/80" : "text-brand-cream/30"
                      }`}
                    >
                      {t.stat.label}
                    </span>
                  </div>
                </div>
              </button>
            ))}

            {/* CTA block */}
            <div className="mt-2 p-5 bg-accent-clay/15 border border-accent-clay/30">
              <p className="font-display text-lg font-bold text-brand-cream mb-1">
                Your home could be next
              </p>
              <p className="font-body text-xs text-brand-cream/55 mb-4">
                Every project begins with a free in-home consultation.
              </p>
              <a
                href="/get-started"
                className="inline-flex items-center gap-2 font-body text-sm font-semibold text-accent-clay hover:text-white transition-colors group"
              >
                Book yours free
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
