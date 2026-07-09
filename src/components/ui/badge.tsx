import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-navy text-white",
        outline: "border-border text-fg-secondary",
        gold: "border-transparent bg-gold/15 text-gold",
        trackA: "border-transparent bg-[#0B2545] text-white",
        trackB: "border-transparent bg-[#13395E] text-white",
        trackC: "border-transparent bg-[#1B4D77] text-white",
        trackD: "border-transparent bg-[#236190] text-white",
        plenary: "border-transparent bg-gold/15 text-navy font-bold",
        invited: "border-gold/30 bg-gold/5 text-gold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
