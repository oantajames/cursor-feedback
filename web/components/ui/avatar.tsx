import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const avatarVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-gradient-to-br from-[#333] to-[#1a1a1a] font-semibold text-muted",
  {
    variants: {
      size: {
        sm: "h-7 w-7 text-[9px]",
        md: "h-7 w-7 text-[9px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface AvatarProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  initials: string;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, initials, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(avatarVariants({ size }), className)}
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
    >
      {initials}
    </span>
  )
);

Avatar.displayName = "Avatar";

export { avatarVariants };
