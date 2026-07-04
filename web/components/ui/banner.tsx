import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const bannerVariants = cva("flex items-center gap-[0.4rem] rounded-lg text-[10px] leading-snug", {
  variants: {
    variant: {
      referral:
        "border border-positive/28 bg-positive/10 px-2 py-[0.45rem] text-[#7ecf88]",
      neutral:
        "border border-border bg-surface-card px-2 py-[0.45rem] text-muted",
    },
  },
  defaultVariants: {
    variant: "referral",
  },
});

export interface BannerProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bannerVariants> {}

export const Banner = forwardRef<HTMLDivElement, BannerProps>(
  ({ className, variant, ...props }, ref) => (
    <div ref={ref} className={cn(bannerVariants({ variant }), className)} {...props} />
  )
);

Banner.displayName = "Banner";

export { bannerVariants };
