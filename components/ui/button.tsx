import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-walnut focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-espresso text-brand-cream hover:bg-brand-charcoal rounded-full shadow-warm-sm hover:shadow-warm-md active:scale-[0.98]",
        secondary:
          "bg-brand-warm text-brand-espresso border border-brand-sand hover:bg-brand-sand rounded-full shadow-warm-sm active:scale-[0.98]",
        outline:
          "border-2 border-brand-espresso text-brand-espresso hover:bg-brand-espresso hover:text-brand-cream rounded-full active:scale-[0.98]",
        ghost:
          "text-brand-espresso hover:bg-brand-warm rounded-full active:scale-[0.98]",
        clay:
          "bg-accent-clay text-white hover:bg-accent-rust rounded-full shadow-warm-sm hover:shadow-warm-md active:scale-[0.98]",
        link: "text-brand-walnut underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "py-3 px-4 text-sm",
        md: "py-3 px-6 text-base",
        lg: "py-3 px-8 text-lg",
        xl: "py-3 px-10 text-xl",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span>Loading…</span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
