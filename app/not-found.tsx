import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Large decorative number */}
        <p className="font-display text-[180px] font-bold text-brand-sand/60 leading-none select-none">
          404
        </p>

        <h1 className="font-display text-3xl md:text-4xl font-bold text-brand-espresso -mt-6 mb-4">
          Page Not Found
        </h1>
        <p className="font-body text-brand-espresso/55 leading-relaxed mb-8 text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/">
            <Button variant="clay" size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/gallery">
            <Button variant="outline" size="lg">
              Browse Gallery
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
