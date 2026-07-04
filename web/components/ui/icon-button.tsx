import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const iconButtonVariants = cva(
  "inline-flex items-center justify-center p-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border",
  {
    variants: {
      variant: {
        ghost:
          "rounded-md border-0 bg-transparent text-dim hover:bg-white/[0.04] hover:text-muted w-[26px] h-[26px]",
        send: "rounded-full border-0 bg-[#333333] text-background w-7 h-7 hover:bg-[#444]",
        tool: "rounded-full border-0 bg-transparent text-dim w-[21px] h-[21px] hover:text-muted",
      },
    },
    defaultVariants: {
      variant: "ghost",
    },
  }
);

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(iconButtonVariants({ variant }), className)}
      {...props}
    />
  )
);

IconButton.displayName = "IconButton";

export { iconButtonVariants };
