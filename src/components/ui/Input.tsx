import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Input — Design System Component
   ========================================================================
   Typography: Roboto Mono, Regular (400)
   Borders:    thin (1px), #E5E5E5, focus → accent
   Corners:    rounded-lg (8px)
   ======================================================================== */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-mono font-medium text-primary mb-1.5"
          >
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            "w-full h-10 px-3 rounded-lg border border-border bg-surface font-mono text-sm text-primary placeholder:text-secondary/50",
            "transition-colors duration-200",
            "focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 focus:ring-offset-background focus:border-accent",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-error focus:ring-error",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs font-mono text-error">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
