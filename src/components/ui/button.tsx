"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-[var(--primary-hover)] shadow-sm hover:shadow",
        secondary:
          "bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08] border border-border",
        outline:
          "bg-transparent text-foreground border border-border-strong hover:border-foreground hover:bg-foreground/[0.03]",
        ghost: "bg-transparent text-foreground hover:bg-foreground/[0.05]",
        link: "bg-transparent text-foreground underline-offset-4 hover:underline px-0",
        accent:
          "bg-accent text-accent-foreground hover:opacity-90 shadow-sm",
      },
      size: {
        sm: "h-8 px-3 text-[13px] rounded-full",
        md: "h-10 px-5 text-[14px] rounded-full",
        lg: "h-12 px-7 text-[15px] rounded-full",
        icon: "h-10 w-10 rounded-full",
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
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
