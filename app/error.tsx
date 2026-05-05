"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="h-20 w-20 rounded-full bg-accent-rust/10 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="h-10 w-10 text-accent-rust" />
        </div>
        <h2 className="font-display text-3xl font-bold text-brand-espresso mb-4">
          Something Went Wrong
        </h2>
        <p className="font-body text-brand-espresso/55 leading-relaxed mb-8">
          We encountered an unexpected error. Please try again — if the problem persists, contact us directly.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button variant="clay" onClick={reset}>
            Try Again
          </Button>
          <a href="mailto:hello@designandsupply.com">
            <Button variant="outline">Contact Support</Button>
          </a>
        </div>
      </div>
    </div>
  );
}
