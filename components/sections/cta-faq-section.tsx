"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { faqItems } from "@/data/faq";

// ─── CTA Banner ───────────────────────────────────────────────────────────────
export function CTABannerSection() {
  return (
    <Section background="cream" spacing="lg" id="cta">
      <div className="relative overflow-hidden bg-brand-espresso">
        {/* Texture accents */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-clay/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-oak/10 blur-3xl pointer-events-none" />

        <div className="relative text-center py-20 px-6">
          <div className="inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.18em] uppercase text-accent-gold bg-accent-gold/10 px-4 py-2 mb-7">
            <Sparkles className="h-3.5 w-3.5" />
            Start Your Transformation
          </div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-cream leading-tight mb-5 max-w-3xl mx-auto">
            Ready to Love Your Closet?
          </h2>

          <p className="font-body text-brand-cream/55 max-w-xl mx-auto mb-10 text-base md:text-lg leading-relaxed">
            Book your free in-home consultation today. Our designer will visit your space, listen to your needs, and present ideas — completely free and with zero obligation.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/get-started">
              <Button variant="clay" size="lg" className="gap-2 group text-base h-14 px-8">
                Book Free Consultation
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-white/10 border-2 border-white/20 text-white hover:bg-white/20 rounded-full text-base h-14 px-8"
              >
                View Gallery
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────
function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof faqItems)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`border-b transition-colors duration-200 ${
        isOpen ? "border-brand-espresso/20" : "border-brand-sand"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span
          className={`font-display font-semibold text-base md:text-lg transition-colors ${
            isOpen ? "text-brand-espresso" : "text-brand-espresso/75 group-hover:text-brand-espresso"
          }`}
        >
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <div
            className={`h-7 w-7 flex items-center justify-center border transition-colors ${
              isOpen
                ? "border-accent-clay bg-accent-clay text-white"
                : "border-brand-sand text-brand-espresso/40 group-hover:border-brand-espresso/30"
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </div>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <div className="pb-5 pr-12">
              <p className="font-body text-brand-espresso/60 leading-relaxed text-sm md:text-base">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq1");

  return (
    <Section background="white" spacing="lg" id="faq">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          eyebrow="FAQ"
          title="Common Questions"
          description="Everything you need to know before starting your closet project."
        />

        <div className="border-t border-brand-sand">
          {faqItems.map((item) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-brand-sand flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-brand-espresso">Still have questions?</p>
            <p className="font-body text-sm text-brand-espresso/50">
              Our team responds within 4 hours on business days.
            </p>
          </div>
          <a href="mailto:hello@designandsupply.com">
            <Button variant="outline" size="md">
              Email Us Directly
            </Button>
          </a>
        </div>
      </div>
    </Section>
  );
}
