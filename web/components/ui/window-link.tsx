import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const windowLinkVariants = cva(
  "inline-flex items-center gap-[0.3rem] border-0 font-normal transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border",
  {
    variants: {
      variant: {
        editor:
          "rounded-md bg-transparent px-[0.35rem] py-[0.2rem] text-xs text-muted hover:bg-white/[0.04] hover:text-foreground",
        agents:
          "rounded-full bg-agents-pill px-4 py-1.5 text-xs font-medium text-background hover:brightness-105",
      },
    },
    defaultVariants: {
      variant: "editor",
    },
  }
);

export interface WindowLinkProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof windowLinkVariants> {
  showIcon?: boolean;
}

export const WindowLink = forwardRef<HTMLButtonElement, WindowLinkProps>(
  ({ className, variant, children, showIcon = true, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(windowLinkVariants({ variant }), className)}
      {...props}
    >
      {children}
      {showIcon && <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden />}
    </button>
  )
);

WindowLink.displayName = "WindowLink";

export { windowLinkVariants };
