import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "cream" | "warm" | "white" | "espresso" | "none";
  spacing?: "sm" | "md" | "lg" | "xl";
  contained?: boolean;
}

const backgrounds = {
  cream: "bg-brand-cream",
  warm: "bg-brand-warm",
  white: "bg-white",
  espresso: "bg-brand-espresso text-brand-cream",
  none: "",
};

const spacings = {
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-32",
  xl: "py-24 md:py-40",
};

export function Section({
  children,
  className,
  id,
  background = "cream",
  spacing = "md",
  contained = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(backgrounds[background], spacings[spacing], className)}
    >
      {contained ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleClassName,
}: SectionHeaderProps) {
  const alignments = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-3 mb-12 md:mb-16",
        alignments[align],
        className
      )}
    >
      {eyebrow && (
        <span className="font-body text-sm font-semibold tracking-[0.15em] uppercase text-accent-clay">
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-espresso leading-[1.1]",
          titleClassName
        )}
      >
        {/* Support \n line breaks in title strings */}
        {title.split("\n").map((line, i, arr) => (
          <span key={i}>
            {line}
            {i < arr.length - 1 && <br />}
          </span>
        ))}
      </h2>
      {description && (
        <p className="font-body text-base md:text-lg text-brand-espresso/65 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
