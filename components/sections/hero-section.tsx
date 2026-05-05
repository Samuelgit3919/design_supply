"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=90",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=90",
  "https://images.unsplash.com/photo-1616627561839-074385245ff6?w=1600&q=90",
];

const STATS = [
  { value: "500+", label: "Closets Built" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "8 Yrs", label: "Craftsmanship" },
  { value: "Free", label: "Consultation" },
];

export function HeroSection() {
  const [activeImg, setActiveImg] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 140]);

  // Auto-rotate hero images
  useEffect(() => {
    const t = setInterval(() => {
      setActiveImg((p) => (p + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById("process");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden bg-brand-espresso"
    >
      {/* ── Parallax background images ─────────────────────────────────────── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 scale-110 pointer-events-none"
      >
        {HERO_IMAGES.map((src, i) => (
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === activeImg ? 1 : 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            <Image
              src={src}
              alt={`Design & Supply closet ${i + 1}`}
              fill
              unoptimized
              className="object-cover object-center"
              priority={i === 0}
              sizes="100vw"
            />
          </motion.div>
        ))}
        {/* Dark gradient overlay — left-heavy for text legibility */}
        <div className="absolute inset-0 bg-brand-espresso/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-espresso/95 via-brand-espresso/75 to-brand-espresso/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-brand-espresso/20 to-transparent" />
      </motion.div>

      {/* ── Image dot selectors ──────────────────────────────────────────── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-2.5">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveImg(i)}
            aria-label={`View image ${i + 1}`}
            className={`transition-all duration-400 rounded-full ${
              i === activeImg
                ? "h-8 w-2 bg-white"
                : "h-2 w-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-32 pb-20">
          <div className="max-w-3xl">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-3 mb-7"
            >
              <span className="flex h-px w-10 bg-accent-clay" />
              <span className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-accent-clay">
                Addis Ababa&apos;s Premier Closet Studio
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-display font-bold text-brand-cream leading-[1.02] tracking-tight mb-6"
              style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
            >
              Custom Closets
              <br />
              <em className="not-italic text-accent-clay">Crafted for</em>
              <br />
              How You Live
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="font-body text-lg md:text-xl text-brand-cream/65 leading-relaxed max-w-xl mb-10"
            >
              Walk-in closets, fitted wardrobes, dressing rooms and reach-in systems — precision-built and installed by our master craftsmen.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="flex flex-wrap gap-4 mb-16"
            >
              <Link href="/get-started">
                <Button
                  variant="clay"
                  size="lg"
                  className="gap-2 group text-base px-8 h-14"
                >
                  Book Free Consultation
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/gallery">
                <Button
                  size="lg"
                  className="gap-2 text-base px-8 h-14 bg-white/10 border-2 border-white/25 text-white hover:bg-white/20 rounded-full backdrop-blur-sm"
                >
                  View Our Work
                </Button>
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.68 }}
              className="flex flex-wrap gap-x-10 gap-y-5"
            >
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="font-display text-3xl font-bold text-white leading-none">
                    {s.value}
                  </span>
                  <span className="font-body text-xs text-brand-cream/50 mt-1 tracking-wide">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="relative z-10 border-t border-white/10 backdrop-blur-sm"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-4">
          <div className="flex items-center justify-between">
            {/* Star reviews */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["SM","JO","AT","LP"].map((init, i) => (
                  <div
                    key={init}
                    className="h-8 w-8 rounded-full border-2 border-brand-espresso bg-brand-oak flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ zIndex: 4 - i }}
                  >
                    {init}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-accent-gold fill-accent-gold" />
                  ))}
                </div>
                <span className="font-body text-[11px] text-white/50">
                  5.0 · 200+ happy clients
                </span>
              </div>
            </div>

            {/* Scroll cue */}
            <button
              onClick={scrollToNext}
              className="hidden md:flex items-center gap-2 font-body text-xs text-white/40 hover:text-white/70 transition-colors group"
            >
              Scroll to explore
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
