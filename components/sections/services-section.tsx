"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Layers, LayoutGrid, DoorOpen,
  Sparkles, SlidersHorizontal, MessageSquare,
  type LucideProps,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { services } from "@/data/services";
import { useInView } from "@/hooks/useInView";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

type LucideIcon = ForwardRefExoticComponent<
  Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
>;

const iconMap: Record<string, LucideIcon> = {
  Layers,
  LayoutGrid,
  DoorOpen,
  Sparkles,
  SlidersHorizontal,
  MessageSquare,
};

export function ServicesSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <Section background="cream" spacing="lg" id="services">
      <SectionHeader
        eyebrow="Our Services"
        title="Every Closet, Perfectly Crafted"
        description="From compact reach-ins to entire dressing room conversions — choose your service and discover what's possible."
      />

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] ?? Layers;
          const isLast = i === services.length - 1;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: "easeOut" }}
              className="group relative bg-white overflow-hidden border border-brand-sand"
            >
              {/* Clickable image area → service detail */}
              <Link href={`/services/${service.slug}`} className="block">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-brand-espresso/0 group-hover:bg-brand-espresso/35 transition-all duration-400 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 font-body text-sm font-semibold text-white border border-white px-4 py-2">
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                  {/* Price tag */}
                  <div className="absolute bottom-0 left-0 bg-brand-espresso px-4 py-2">
                    <span className="font-body text-xs font-semibold text-white tracking-wide">
                      {service.startingPrice}
                    </span>
                  </div>
                  {/* Turnaround badge */}
                  <div className="absolute bottom-0 right-0 bg-accent-clay px-3 py-2">
                    <span className="font-body text-xs font-semibold text-white">
                      {service.turnaround}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="h-9 w-9 bg-brand-cream flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="h-4 w-4 text-accent-clay" />
                  </div>
                  <div>
                    <Link href={`/services/${service.slug}`}>
                      <h3 className="font-display text-lg font-bold text-brand-espresso hover:text-accent-clay transition-colors leading-tight">
                        {service.title}
                      </h3>
                    </Link>
                    <p className="font-body text-xs text-accent-clay font-medium mt-0.5">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                <p className="font-body text-sm text-brand-espresso/60 leading-relaxed mb-4">
                  {service.description}
                </p>

                <ul className="space-y-1.5 mb-5 border-t border-brand-sand pt-4">
                  {service.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 font-body text-xs text-brand-espresso/65"
                    >
                      <span className="h-px w-4 bg-accent-clay shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-brand-espresso hover:text-accent-clay transition-colors group/link"
                >
                  Explore service
                  <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
