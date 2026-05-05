"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Award,
  Users,
  Leaf,
  Zap,
  Star,
  ArrowRight,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { teamMembers } from "@/data/team";
import { useInView } from "@/hooks/useInView";

const whyChooseUs = [
  {
    icon: Award,
    title: "Master Craftsmen",
    desc: "Our team has a combined 40+ years of joinery and furniture-making experience.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "Most projects complete in 2–4 weeks from design approval to final installation.",
  },
  {
    icon: Heart,
    title: "Client-First",
    desc: "We listen first, design second. Your vision drives every decision we make.",
  },
  {
    icon: Leaf,
    title: "Sustainable Materials",
    desc: "We source from certified suppliers and responsibly dispose of old furniture.",
  },
  {
    icon: Users,
    title: "End-to-End Service",
    desc: "One team handles design, build, and installation. No subcontractors.",
  },
  {
    icon: Star,
    title: "5-Year Warranty",
    desc: "Industry-leading warranty on all workmanship. We stand behind everything we build.",
  },
];

function TeamCard({ member, index }: { member: (typeof teamMembers)[number]; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative rounded-3xl overflow-hidden mb-4 aspect-[3/4]">
        <Image
          src={member.avatar}
          alt={member.name}
          fill
          className="object-cover bg-brand-sand group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/70 via-transparent to-transparent" />

        {/* Social Icons */}
        <div className="absolute bottom-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {member.social.linkedin && (
            <a
              href={member.social.linkedin}
              className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {member.social.instagram && (
            <a
              href={member.social.instagram}
              className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-lg font-bold text-brand-espresso">{member.name}</h3>
      <p className="font-body text-sm text-accent-clay font-medium mb-2">{member.role}</p>
      <p className="font-body text-sm text-brand-espresso/60 leading-relaxed">{member.bio}</p>
    </motion.div>
  );
}

export function AboutClient() {
  const { ref: statsRef, inView: statsInView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <>
      {/* Hero */}
      <div className="relative bg-brand-warm overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute top-0 right-0 h-full w-1/2 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=60"
            alt=""
            fill
            className="object-cover"
            aria-hidden
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-accent-clay">
              Our Story
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-espresso mt-3 mb-5 leading-tight">
              Built on Craft,<br />Driven by Care
            </h1>
            <p className="font-body text-brand-espresso/60 text-lg leading-relaxed">
              We&apos;re a team of designers and craftsmen who believe your home deserves furniture that truly fits — your space, your life, and your vision.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <Section background="white" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeader
              eyebrow="Our Story"
              title="How Design & Supply Began"
              align="left"
              className="mb-6"
            />
            <div className="space-y-4 font-body text-brand-espresso/65 leading-relaxed">
              <p>
                Design & Supply was founded in 2016 by Elena Marchetti after a decade working in high-end interior architecture across Europe and East Africa. She kept seeing the same problem: beautiful spaces ruined by furniture that didn&apos;t fit — either physically or aesthetically.
              </p>
              <p>
                She started small, with a workshop, two craftsmen, and a simple promise: every piece would be built specifically for the space it was going into. No compromises, no flat-pack workarounds.
              </p>
              <p>
                Eight years later, we&apos;ve completed over 500 projects, built a team of 20 designers and craftsmen, and still hold that original promise. Every project starts with listening, ends with perfection, and is backed by our 5-year warranty.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm-xl aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=85"
                alt="Design & Supply workshop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Stats overlay */}
            <div
              ref={statsRef as React.RefObject<HTMLDivElement>}
              className="absolute -bottom-6 -left-6 bg-brand-espresso rounded-3xl p-6 text-brand-cream grid grid-cols-2 gap-5 shadow-warm-xl"
            >
              {[
                { value: "500+", label: "Projects" },
                { value: "8 Yrs", label: "Experience" },
                { value: "98%", label: "Satisfaction" },
                { value: "20+", label: "Team Members" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <p className="font-display text-2xl font-bold">{stat.value}</p>
                  <p className="font-body text-xs text-brand-cream/50">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section background="cream" spacing="md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-brand-espresso text-brand-cream rounded-3xl p-8 md:p-10">
            <h3 className="font-display text-2xl font-bold mb-4">Our Mission</h3>
            <p className="font-body text-brand-cream/65 leading-relaxed">
              To make custom, high-quality furniture accessible to every household — combining the artistry of traditional joinery with modern design thinking and transparent, honest service.
            </p>
          </div>
          <div className="bg-accent-clay/10 rounded-3xl p-8 md:p-10 border border-accent-clay/20">
            <h3 className="font-display text-2xl font-bold text-brand-espresso mb-4">Our Vision</h3>
            <p className="font-body text-brand-espresso/65 leading-relaxed">
              A world where no one settles for furniture that almost fits. Where every kitchen, bedroom, and office is designed with the same care and intentionality as the people who live and work in them.
            </p>
          </div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section background="white" spacing="lg">
        <SectionHeader
          eyebrow="Why Us"
          title="The Design & Supply Difference"
          description="There are many furniture companies. Here's why clients choose us — and come back."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChooseUs.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-brand-cream rounded-3xl p-6 hover:shadow-warm-sm transition-shadow duration-300"
              >
                <div className="h-11 w-11 rounded-xl bg-accent-clay/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-accent-clay" />
                </div>
                <h3 className="font-display text-lg font-bold text-brand-espresso mb-2">{item.title}</h3>
                <p className="font-body text-sm text-brand-espresso/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Team */}
      <Section background="warm" spacing="lg">
        <SectionHeader
          eyebrow="The Team"
          title="Meet the People Behind the Craft"
          description="Every piece we build carries the fingerprints of our passionate team."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {teamMembers.map((member, i) => (
            <TeamCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="espresso" spacing="md">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-cream mb-4">
            Let&apos;s Build Something Beautiful Together
          </h2>
          <p className="font-body text-brand-cream/60 mb-8 leading-relaxed">
            Start with a free, no-obligation consultation. We&apos;ll come to your space, listen to your vision, and design something extraordinary.
          </p>
          <Link href="/get-started">
            <Button variant="clay" size="lg" className="gap-2 group">
              Start Your Project
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
