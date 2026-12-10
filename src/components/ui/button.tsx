import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-body-sm font-medium transition-all duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white shadow-sm hover:bg-primary/90 hover:-translate-y-px active:translate-y-0",
        secondary:
          "bg-secondary text-foreground border border-border hover:bg-surface-2",
        outline:
          "border border-border-strong bg-transparent text-foreground hover:bg-surface-1",
        ghost:
          "bg-transparent text-muted hover:bg-surface-1 hover:text-foreground",
        ai: "bg-gradient-brand text-white shadow-sm hover:shadow-glow hover:-translate-y-px active:translate-y-0",
        danger:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3.5 text-caption",
        md: "h-[2.375rem] px-[1.125rem] text-body-sm",
        lg: "h-11 px-6 text-body",
        xl: "h-[3.25rem] px-8 text-body-lg",
        icon: "h-[2.375rem] w-[2.375rem]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
