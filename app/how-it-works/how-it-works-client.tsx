"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  Ruler,
  Palette,
  Hammer,
  CheckCircle,
  ArrowRight,
  Shield,
  Clock,
  DollarSign,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";

const timelineSteps = [
  {
    icon: CalendarCheck,
    step: 1,
    title: "Book Your Free Consultation",
    description:
      "Fill out our simple online form or call us directly. We'll schedule a convenient time to visit your home — at no cost, with no pressure.",
    duration: "Day 1",
    detail: "Our designer visits your space, takes detailed measurements, and listens carefully to your ideas, style preferences, and budget.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    icon: Ruler,
    step: 2,
    title: "Precision Survey & Planning",
    description:
      "We laser-measure every dimension of your space and note all architectural features — power points, pipework, ceiling heights, and quirks.",
    duration: "Days 2–3",
    detail: "We also assess natural light, traffic flow, and how you actually use the space. This precision ensures a perfect fit, every time.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  },
  {
    icon: Palette,
    step: 3,
    title: "Custom Design & Quote",
    description:
      "Within 5 business days we'll present your personalised 3D design including material options, finishes, hardware, and a transparent price breakdown.",
    duration: "Days 4–7",
    detail: "We offer three design variations and unlimited revision rounds until you're completely happy. No surprises — the quoted price is the final price.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    icon: Hammer,
    step: 4,
    title: "Expert Build & Craftsmanship",
    description:
      "Once you approve the design and pay the 30% deposit, our master craftsmen begin building your furniture in our workshop.",
    duration: "Weeks 2–4",
    detail: "We use premium materials and traditional joinery techniques. Every component is built, finished, and quality-checked before leaving our workshop.",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
  },
  {
    icon: CheckCircle,
    step: 5,
    title: "Flawless Installation & Sign-Off",
    description:
      "Our installation team arrives on the agreed date and completes most projects within 1–2 days, leaving your home spotless.",
    duration: "Days 14–28",
    detail: "We do a detailed walkthrough with you, address any final adjustments on the spot, and only collect the balance payment when you're 100% satisfied.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
  },
];

const afterBookingItems = [
  { icon: Shield, title: "5-Year Warranty", desc: "All workmanship is covered by our comprehensive warranty." },
  { icon: Clock, title: "Ongoing Support", desc: "We're available for adjustments, touch-ups, and questions after installation." },
  { icon: DollarSign, title: "Referral Rewards", desc: "Refer a friend and earn a 10% credit on your next project." },
];

const pricingPoints = [
  { range: "From $1,200", label: "TV Units & Media Walls" },
  { range: "From $1,600", label: "Office Storage" },
  { range: "From $1,800", label: "Wardrobes" },
  { range: "From $2,400", label: "Custom Closets" },
  { range: "From $4,800", label: "Kitchen Cabinets" },
  { range: "Free", label: "Design Consultation" },
];

function TimelineStep({ step, index }: { step: (typeof timelineSteps)[number]; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const Icon = step.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${!isEven ? "lg:flex lg:flex-row-reverse" : ""}`}
    >
      {/* Content */}
      <div className="flex gap-5">
        <div className="flex flex-col items-center">
          <div className="h-14 w-14 rounded-2xl bg-accent-clay text-white flex items-center justify-center shrink-0 shadow-warm-md">
            <Icon className="h-6 w-6" />
          </div>
          {index < timelineSteps.length - 1 && (
            <div className="w-0.5 flex-1 bg-brand-sand mt-3 min-h-[40px]" />
          )}
        </div>
        <div className="pb-8 flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-body text-xs font-semibold text-accent-clay tracking-wider uppercase">
              Step {step.step}
            </span>
            <span className="font-body text-xs text-brand-espresso/40 bg-brand-sand/60 rounded-full px-2.5 py-0.5">
              {step.duration}
            </span>
          </div>
          <h3 className="font-display text-2xl font-bold text-brand-espresso mb-3">{step.title}</h3>
          <p className="font-body text-brand-espresso/65 leading-relaxed mb-3">{step.description}</p>
          <p className="font-body text-sm text-brand-espresso/50 leading-relaxed bg-brand-warm rounded-xl p-4">
            {step.detail}
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="relative h-64 lg:h-80 rounded-3xl overflow-hidden shadow-warm-md">
        <Image
          src={step.image}
          alt={step.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </motion.div>
  );
}

export function HowItWorksClient() {
  return (
    <>
      {/* Hero */}
      <div className="bg-brand-warm pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-accent-clay">
              The Process
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-espresso mt-3 mb-5 leading-tight">
              How We Transform Your Space
            </h1>
            <p className="font-body text-brand-espresso/60 text-lg leading-relaxed">
              From your very first message to the final reveal, we make the journey simple, transparent, and genuinely enjoyable. Here&apos;s exactly what to expect.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Timeline */}
      <Section background="white" spacing="lg">
        <SectionHeader
          eyebrow="The Journey"
          title="Your 5-Step Transformation"
          description="Every project follows our proven process — designed to be stress-free for you and deliver exceptional results every time."
        />
        <div className="flex flex-col gap-4">
          {timelineSteps.map((step, i) => (
            <TimelineStep key={step.step} step={step} index={i} />
          ))}
        </div>
      </Section>

      {/* After Booking */}
      <Section background="warm" spacing="md">
        <SectionHeader
          eyebrow="After Installation"
          title="We Don't Disappear"
          description="Our relationship doesn't end when we pack up our tools."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {afterBookingItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-3xl p-7 shadow-warm-sm">
                <div className="h-12 w-12 rounded-xl bg-accent-clay/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-accent-clay" />
                </div>
                <h3 className="font-display text-lg font-bold text-brand-espresso mb-2">{item.title}</h3>
                <p className="font-body text-sm text-brand-espresso/60 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Pricing Transparency */}
      <Section background="cream" spacing="md">
        <SectionHeader
          eyebrow="Pricing"
          title="Transparent Pricing, Always"
          description="No hidden costs. No surprises. Here are our starting prices — your final quote will depend on your space size and chosen materials."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {pricingPoints.map((p) => (
            <div key={p.label} className="bg-white rounded-2xl p-5 text-center shadow-warm-sm border border-brand-sand/50">
              <p className="font-display text-xl font-bold text-accent-clay">{p.range}</p>
              <p className="font-body text-xs text-brand-espresso/60 mt-1">{p.label}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-sm text-center text-brand-espresso/40 mt-6">
          * Prices are indicative. Get your exact quote during the free consultation.
        </p>
      </Section>

      {/* CTA */}
      <Section background="espresso" spacing="md">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-cream mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-brand-cream/60 mb-8">
            Book your free, no-obligation consultation today. We&apos;ll come to you.
          </p>
          <Link href="/get-started">
            <Button variant="clay" size="lg" className="gap-2 group">
              Book Free Consultation
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
