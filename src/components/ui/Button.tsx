import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Button — Design System Component
   ========================================================================
   Typography: Roboto Mono, Medium (500)
   Accent:     #3478C8
   Corners:    rounded-lg (8px)
   Shadows:    minimal
   ======================================================================== */

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-mono font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none rounded-lg cursor-pointer";

  const variantStyles = {
    primary:
      "bg-accent text-on-accent hover:bg-accent-hover shadow-xs active:scale-[0.98]",
    secondary:
      "bg-surface-muted text-primary hover:bg-border",
    outline:
      "border border-border bg-transparent text-primary hover:bg-surface-muted",
    ghost:
      "bg-transparent text-secondary hover:text-primary hover:bg-surface-muted",
  };

  const sizeStyles = {
    sm: "h-9 px-3 text-xs gap-1.5",
    md: "h-10 px-4 py-2 text-sm gap-2",
    lg: "h-12 px-6 text-base gap-2.5",
  };

  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};
