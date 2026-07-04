import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = cva("inline-flex items-center font-medium", {
  variants: {
    variant: {
      new: "rounded-full border border-[#6eb5ff]/28 bg-[#6eb5ff]/14 text-[9px] font-semibold tracking-wide text-[#6eb5ff] px-[0.35rem] py-[0.08rem]",
      "diff-plus": "text-[10px] text-positive",
      "diff-minus": "text-[10px] text-negative",
      plan: "rounded-full border border-border bg-surface-elevated text-muted text-[10px] px-2 py-0.5",
    },
  },
  defaultVariants: {
    variant: "plan",
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  )
);

Badge.displayName = "Badge";

export { badgeVariants };
