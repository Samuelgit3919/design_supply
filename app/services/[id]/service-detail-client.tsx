"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Check, Clock, ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { services } from "@/data/services";
import type { Service } from "@/types";

export function ServiceDetailClient({ service }: { service: Service }) {
  const [activeImg, setActiveImg] = useState(0);

  // Related services (other services, max 3)
  const related = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <div className="relative bg-brand-espresso overflow-hidden pt-24 pb-0">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-espresso/80 via-brand-espresso/60 to-brand-espresso" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-12 pb-20">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-body text-xs text-brand-cream/40 mb-8">
            <Link href="/" className="hover:text-brand-cream/70 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/#services" className="hover:text-brand-cream/70 transition-colors">Services</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-accent-clay">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-end">
            <div>
              <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-accent-clay mb-4">
                {service.startingPrice}
              </span>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-cream leading-tight mb-4">
                {service.title}
              </h1>
              <p className="font-display text-xl text-accent-clay italic mb-6">
                {service.tagline}
              </p>
              <p className="font-body text-brand-cream/65 leading-relaxed max-w-lg mb-8 text-base">
                {service.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/get-started">
                  <Button variant="clay" size="lg" className="gap-2 group">
                    Book Free Consultation
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/gallery">
                  <Button
                    size="lg"
                    className="bg-white/10 border border-white/20 text-white hover:bg-white/20 rounded-full"
                  >
                    View Gallery
                  </Button>
                </Link>
              </div>
            </div>

            {/* Turnaround pill */}
            <div className="hidden lg:flex justify-end">
              <div className="bg-white/8 border border-white/15 backdrop-blur-sm p-8 text-center">
                <Clock className="h-8 w-8 text-accent-clay mx-auto mb-3" />
                <p className="font-display text-3xl font-bold text-white">{service.turnaround}</p>
                <p className="font-body text-sm text-brand-cream/50 mt-1">typical turnaround</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Gallery ───────────────────────────────────────────────────── */}
      <Section background="white" spacing="md">
        <div className="mb-6">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-accent-clay">
            Project Gallery
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
          {/* Main image */}
          <motion.div
            key={activeImg}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative aspect-video overflow-hidden"
          >
            <Image
              src={service.gallery[activeImg]}
              alt={`${service.title} gallery ${activeImg + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 70vw"
            />
          </motion.div>

          {/* Thumbnails */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible lg:w-[120px]">
            {service.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative shrink-0 overflow-hidden transition-all duration-200 ${
                  i === activeImg
                    ? "ring-2 ring-accent-clay ring-offset-2 opacity-100"
                    : "opacity-50 hover:opacity-80"
                }`}
                style={{ width: 120, height: 80 }}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Features + Process ────────────────────────────────────────── */}
      <Section background="cream" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Features */}
          <div>
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-accent-clay mb-4 block">
              What&apos;s Included
            </span>
            <h2 className="font-display text-3xl font-bold text-brand-espresso mb-7">
              Everything You Need
            </h2>
            <ul className="space-y-3">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3">
                  <span className="h-6 w-6 bg-accent-clay flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5 text-white" />
                  </span>
                  <span className="font-body text-brand-espresso/75 leading-relaxed text-sm">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Process */}
          <div>
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-accent-clay mb-4 block">
              Our Process
            </span>
            <h2 className="font-display text-3xl font-bold text-brand-espresso mb-7">
              How It Works
            </h2>
            <div className="flex flex-col gap-5">
              {service.process.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="h-10 w-10 bg-brand-espresso flex items-center justify-center shrink-0 font-display font-bold text-white text-sm">
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="font-body font-semibold text-brand-espresso mb-1">{step.title}</p>
                    <p className="font-body text-sm text-brand-espresso/55 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <Section background="espresso" spacing="md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-cream mb-2">
              Ready to get started?
            </h2>
            <p className="font-body text-brand-cream/55">
              Book a free consultation — we&apos;ll come to you.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <Link href="/get-started">
              <Button variant="clay" size="lg" className="gap-2 group">
                Book Consultation
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/#services">
              <Button
                size="lg"
                className="bg-white/10 border border-white/20 text-white hover:bg-white/20 rounded-full"
              >
                All Services
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Related Services ──────────────────────────────────────────── */}
      <Section background="white" spacing="md">
        <div className="mb-8">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-accent-clay">
            Explore More
          </span>
          <h3 className="font-display text-2xl font-bold text-brand-espresso mt-2">
            Other Services
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((s, i) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              className="group relative overflow-hidden block border border-brand-sand"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="33vw"
                />
                <div className="absolute inset-0 bg-brand-espresso/40 group-hover:bg-brand-espresso/20 transition-colors" />
              </div>
              <div className="p-5 border-t border-brand-sand">
                <p className="font-display font-bold text-brand-espresso group-hover:text-accent-clay transition-colors">
                  {s.title}
                </p>
                <p className="font-body text-xs text-brand-espresso/50 mt-1">{s.startingPrice}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── Back link ─────────────────────────────────────────────────── */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-8">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 font-body text-sm text-brand-espresso/50 hover:text-brand-espresso transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all services
        </Link>
      </div>
    </>
  );
}
