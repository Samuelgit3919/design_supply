import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "warm" | "clay" | "sage" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-brand-espresso/10 text-brand-espresso",
    warm: "bg-brand-oak/20 text-brand-walnut",
    clay: "bg-accent-clay/15 text-accent-rust",
    sage: "bg-accent-sage/20 text-accent-sage",
    outline: "border border-brand-sand text-brand-espresso",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium font-body tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
