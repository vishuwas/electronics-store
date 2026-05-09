import React from "react";
import { cn } from "@/lib/utils";
import { BADGE_STYLES } from "@/lib/utils";
import type { Product } from "@/types";

interface BadgeProps {
  badge: NonNullable<Product["badge"]>;
  className?: string;
}

export function Badge({ badge, className }: BadgeProps) {
  const { label, classes } = BADGE_STYLES[badge];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-display font-semibold tracking-wide uppercase",
        classes,
        className
      )}
    >
      {label}
    </span>
  );
}
