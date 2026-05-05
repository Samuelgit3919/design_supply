import type { Metadata } from "next";
import { GetStartedClient } from "./get-started-client";

export const metadata: Metadata = {
  title: "Get Started — Book Your Free Consultation",
  description:
    "Book your free, no-obligation furniture design consultation. We'll visit your space and design something extraordinary.",
};

export default function GetStartedPage() {
  return <GetStartedClient />;
}
