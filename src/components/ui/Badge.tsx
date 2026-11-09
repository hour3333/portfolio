import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Badge — Design System Component
   ========================================================================
   Typography: Roboto Mono, Regular (400), text-xs
   Corners:    rounded-full (pill shape)
   Borders:    thin (1px), color-border
   ======================================================================== */

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline" | "success";
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = "default",
  ...props
}) => {
  const variantStyles = {
    default:
      "bg-accent-light text-accent border border-accent/20",
    secondary:
      "bg-surface-muted text-secondary border border-border",
    outline:
      "border border-border text-secondary bg-transparent",
    success:
      "bg-success-light text-success border border-success/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-normal tracking-wide transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
