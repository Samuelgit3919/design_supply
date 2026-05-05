import type { Metadata } from "next";
import { HowItWorksClient } from "./how-it-works-client";

export const metadata: Metadata = {
  title: "How It Works — Our Process",
  description:
    "Discover how Design & Supply transforms your space in 5 simple steps — from free consultation to final installation.",
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
