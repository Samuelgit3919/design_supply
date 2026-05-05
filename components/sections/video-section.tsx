"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <Section background="white" spacing="lg" id="video">
      <SectionHeader
        eyebrow="Our Process in Action"
        title="Watch How We Work"
        description="From measuring your closet space to the final reveal — see exactly how our craftsmen bring your design to life."
      />

      <div className="relative overflow-hidden shadow-warm-xl aspect-video max-w-4xl mx-auto">
        {!playing ? (
          <>
            <Image
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=85"
              alt="Design & Supply closet workshop process"
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
            <div className="absolute inset-0 bg-brand-espresso/50" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                onClick={() => setPlaying(true)}
                className="group relative"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
              >
                <span className="absolute inset-0 bg-white/20 animate-ping" />
                <div className="relative h-24 w-24 bg-white flex items-center justify-center shadow-warm-xl group-hover:bg-accent-clay transition-colors duration-300">
                  <Play className="h-10 w-10 text-brand-espresso group-hover:text-white fill-current ml-1 transition-colors duration-300" />
                </div>
              </motion.button>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display text-xl font-bold text-white mb-1">
                Design & Supply — Our Craft
              </p>
              <p className="font-body text-sm text-white/60">
                A 2-minute look inside our closet workshop
              </p>
            </div>
          </>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full bg-brand-espresso flex items-center justify-center"
            >
              <div className="text-center text-brand-cream">
                <div className="h-14 w-14 border-4 border-brand-cream/20 border-t-brand-cream animate-spin mx-auto mb-4" />
                <p className="font-display text-lg">Loading video…</p>
                <p className="font-body text-sm text-brand-cream/50 mt-2">
                  ReactPlayer integration ready for production
                </p>
              </div>
              <button
                onClick={() => setPlaying(false)}
                className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-8">
        {[
          { value: "3 Weeks", label: "Avg. Completion" },
          { value: "1 Day", label: "Installation" },
          { value: "5 Years", label: "Warranty" },
        ].map((item, i) => (
          <div
            key={item.label}
            className="text-center p-6 bg-brand-cream border border-brand-sand shadow-warm-sm"
          >
            <p className="font-display text-2xl font-bold text-brand-espresso">{item.value}</p>
            <p className="font-body text-xs text-brand-espresso/45 mt-1 tracking-wide uppercase">{item.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
