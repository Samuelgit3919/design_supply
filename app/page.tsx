import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessStepsSection } from "@/components/sections/process-steps-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TransformationsSection } from "@/components/sections/transformations-section";
import { VideoSection } from "@/components/sections/video-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CTABannerSection, FAQSection } from "@/components/sections/cta-faq-section";

export const metadata: Metadata = {
  title: "Design & Supply — Custom Closets Designed for How You Live",
  description:
    "Walk-in closets, fitted wardrobes, dressing rooms and reach-in systems precision-built and installed in Addis Ababa. Book your free consultation today.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProcessStepsSection />
      <ServicesSection />
      <TransformationsSection />
      <VideoSection />
      <TestimonialsSection />
      <CTABannerSection />
      <FAQSection />
    </>
  );
}
