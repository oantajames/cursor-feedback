import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const tabVariants = cva(
  "border-0 bg-transparent text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border disabled:opacity-40 disabled:cursor-not-allowed",
  {
    variants: {
      active: {
        true: "text-foreground font-medium",
        false: "text-dim hover:text-muted",
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

export interface TabProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof tabVariants> {}

export const Tab = forwardRef<HTMLButtonElement, TabProps>(
  ({ className, active, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active ?? false}
      className={cn(tabVariants({ active }), "px-3 py-2", className)}
      {...props}
    />
  )
);

Tab.displayName = "Tab";

export { tabVariants };
