import type { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
  title: "About Us — Our Story & Team",
  description:
    "Learn about Design & Supply — our founding story, mission, values, and the craftsmen who build every piece with care.",
};

export default function AboutPage() {
  return <AboutClient />;
}
