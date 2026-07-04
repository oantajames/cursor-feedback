import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "h-[27px] w-full rounded-md border border-border bg-surface-editor px-[0.55rem] text-xs text-muted placeholder:text-dim focus:outline-none focus:ring-1 focus:ring-border",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
