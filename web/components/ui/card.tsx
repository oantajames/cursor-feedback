import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const cardVariants = cva("rounded-lg border", {
  variants: {
    variant: {
      default: "border-border bg-surface-card p-[0.55rem]",
      elevated: "border-border bg-surface-card p-4 shadow-lg",
      composer:
        "rounded-[14px] border-border bg-surface-card px-[0.85rem] pt-3 pb-[0.65rem] shadow-[0_12px_40px_rgba(0,0,0,0.25)]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariants({ variant }), className)} {...props} />
  )
);

Card.displayName = "Card";

export { cardVariants };
