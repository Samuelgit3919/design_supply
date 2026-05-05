"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { testimonials } from "@/data/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "text-accent-gold fill-accent-gold" : "text-brand-sand"}`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-warm-sm h-full flex flex-col">
      <StarRating rating={testimonial.rating} />

      <blockquote className="font-body text-brand-espresso/75 leading-relaxed mt-4 mb-6 flex-1 text-sm md:text-base">
        &ldquo;{testimonial.review}&rdquo;
      </blockquote>

      <div className="flex items-center gap-3 pt-4 border-t border-brand-sand">
        <div className="relative h-11 w-11 rounded-full overflow-hidden shrink-0 bg-brand-sand">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            className="object-cover"
            sizes="44px"
            unoptimized
          />
        </div>
        <div className="min-w-0">
          <p className="font-body font-semibold text-brand-espresso text-sm truncate">
            {testimonial.name}
          </p>
          <p className="font-body text-xs text-brand-espresso/50 truncate">
            {testimonial.location}
          </p>
        </div>
        <div className="ml-auto shrink-0">
          <span className="font-body text-xs text-accent-clay bg-accent-clay/10 rounded-full px-2.5 py-1 font-medium">
            {testimonial.project}
          </span>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Manual autoplay — no plugin dependency
  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <Section background="cream" spacing="lg" id="testimonials">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <SectionHeader
          eyebrow="Client Love"
          title="What Our Clients Are Saying"
          description="Don't take our word for it — hear from the people who live with our furniture every day."
          align="left"
          className="mb-0"
        />

        <div className="flex gap-3 shrink-0">
          <button
            onClick={scrollPrev}
            className="h-11 w-11 rounded-full border-2 border-brand-sand bg-white hover:bg-brand-espresso hover:border-brand-espresso hover:text-white text-brand-espresso transition-all duration-200 flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={scrollNext}
            className="h-11 w-11 rounded-full border-2 border-brand-sand bg-white hover:bg-brand-espresso hover:border-brand-espresso hover:text-white text-brand-espresso transition-all duration-200 flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5 -ml-5">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex-none w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] pl-5"
            >
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              selectedIndex === i
                ? "w-6 bg-accent-clay"
                : "w-1.5 bg-brand-sand hover:bg-brand-oak"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </Section>
  );
}
