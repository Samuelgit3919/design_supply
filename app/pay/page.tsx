import type { Metadata } from "next";
import { PayClient } from "./pay-client";

export const metadata: Metadata = {
  title: "Pay Here — Secure Payment",
  description:
    "Make a secure deposit or balance payment for your Design & Supply project.",
};

export default function PayPage() {
  return <PayClient />;
}
