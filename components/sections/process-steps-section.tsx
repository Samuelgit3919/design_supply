"use client";

import { motion } from "framer-motion";
import { Camera, Pencil, Hammer } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { useInView } from "@/hooks/useInView";

const steps = [
  {
    icon: Camera,
    number: "01",
    title: "Submit Your Space",
    description:
      "Book a free in-home survey or send us photos and dimensions. Our designer visits, laser-measures every angle, and learns exactly how you use your closet.",
    color: "bg-accent-clay/10 text-accent-clay",
    highlight: "Free visit",
  },
  {
    icon: Pencil,
    number: "02",
    title: "Receive Your Design",
    description:
      "Within 5 business days you'll receive a personalised 3D render, full material specification, and a transparent fixed price — no hidden costs, ever.",
    color: "bg-accent-sage/15 text-accent-sage",
    highlight: "In 5 days",
  },
  {
    icon: Hammer,
    number: "03",
    title: "We Build & Install",
    description:
      "Your closet is precision-built in our Addis Ababa workshop, then installed by our own team — not subcontractors. Most installs are complete in a single day.",
    color: "bg-brand-oak/20 text-brand-walnut",
    highlight: "1-day install",
  },
];

export function ProcessStepsSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <Section background="white" spacing="lg" id="process">
      <SectionHeader
        eyebrow="How It Works"
        title="Your Closet in Three Steps"
        description="From first contact to final reveal — our process is designed to be effortless for you and meticulous on our end."
      />

      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
      >
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.14, ease: "easeOut" }}
              className="bg-brand-cream p-8 md:p-10 relative group hover:bg-white transition-colors duration-300"
            >
              {/* Number watermark */}
              <div className="absolute top-5 right-7 font-display text-7xl font-bold text-brand-sand/70 leading-none select-none group-hover:text-brand-sand/50 transition-colors">
                {step.number}
              </div>

              <div className={`h-14 w-14 ${step.color} flex items-center justify-center mb-6 relative z-10`}>
                <Icon className="h-6 w-6" />
              </div>

              {/* Highlight pill */}
              <span className="inline-block font-body text-[10px] font-bold tracking-[0.15em] uppercase text-accent-clay bg-accent-clay/10 px-2.5 py-1 mb-3">
                {step.highlight}
              </span>

              <h3 className="font-display text-xl font-bold text-brand-espresso mb-3">
                {step.title}
              </h3>
              <p className="font-body text-sm text-brand-espresso/60 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
