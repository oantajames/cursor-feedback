import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const textareaVariants = cva(
  "w-full resize-none bg-transparent text-foreground placeholder:text-dim focus:outline-none",
  {
    variants: {
      variant: {
        default: "rounded-md border border-border bg-surface-editor px-3 py-2 text-sm",
        composer: "min-h-[72px] border-0 p-0 text-sm leading-[1.45]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(textareaVariants({ variant }), className)}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";

export { textareaVariants };
