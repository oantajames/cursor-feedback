import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const chipVariants = cva(
  "inline-flex items-center gap-1 font-normal transition-colors",
  {
    variants: {
      variant: {
        model:
          "rounded-full border-0 bg-transparent text-muted text-xs p-0",
        mode: "rounded-full border border-accent-grind/35 bg-accent-grind/15 text-accent-grind-strong text-[11px] px-[0.54rem] py-[0.16rem]",
        plan: "rounded-full border border-border bg-surface-elevated text-muted text-[10px] px-2 py-0.5",
        context:
          "rounded-full border border-border bg-surface-elevated text-muted text-[11px] px-2 py-[0.18rem] hover:text-foreground hover:border-[#333]",
      },
    },
    defaultVariants: {
      variant: "plan",
    },
  }
);

export interface ChipProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof chipVariants> {}

export const Chip = forwardRef<HTMLSpanElement, ChipProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(chipVariants({ variant }), className)} {...props} />
  )
);

Chip.displayName = "Chip";

export { chipVariants };
