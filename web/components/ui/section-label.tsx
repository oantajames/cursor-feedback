import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SectionLabelProps = HTMLAttributes<HTMLParagraphElement>;

export const SectionLabel = forwardRef<HTMLParagraphElement, SectionLabelProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        "mb-[0.4rem] mt-[0.7rem] text-[10px] font-normal uppercase tracking-[0.08em] text-dim first:mt-0",
        className
      )}
      {...props}
    />
  )
);

SectionLabel.displayName = "SectionLabel";
