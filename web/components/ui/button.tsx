import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-normal transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "rounded-full border border-primary/50 bg-primary/15 text-primary-strong hover:bg-primary/25 text-[11px] px-[0.68rem] py-[0.2rem]",
        secondary:
          "rounded-md border border-border bg-surface-editor text-muted hover:text-foreground text-xs h-7 w-full",
        ghost:
          "rounded-md border-0 bg-transparent text-muted hover:bg-white/[0.04] hover:text-foreground text-xs px-2 py-1.5",
        update:
          "rounded-full border-0 bg-[#2f6fed] text-white hover:bg-[#3d7af5] text-[10px] font-medium px-[0.55rem] py-[0.22rem]",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  )
);

Button.displayName = "Button";

export { buttonVariants };
