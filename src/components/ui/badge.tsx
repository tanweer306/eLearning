import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-primary-100 text-primary-700 border border-primary-200",
        secondary:
        "bg-secondary-100 text-secondary-700 border border-secondary-200",
        accent: "bg-accent-100 text-accent-700 border border-accent-200",
        success: "bg-green-100 text-green-700 border border-green-200",
        warning: "bg-yellow-100 text-yellow-700 border border-yellow-200",
        danger: "bg-red-100 text-red-700 border border-red-200",
        neutral: "bg-neutral-100 text-neutral-700 border border-neutral-200"
      }
    },
    defaultVariants: {
      variant: "neutral"
    }
  }
);

export interface BadgeProps extends
  React.HTMLAttributes<HTMLDivElement>,
  VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div
      className={cn(badgeVariants({ variant }), className)}
      {...props}
      data-oid="xosy_e6" />);


}

export { Badge, badgeVariants };