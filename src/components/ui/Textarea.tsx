import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Textarea — Design System Component
   ========================================================================
   Typography: Roboto Mono, Regular (400)
   Borders:    thin (1px), #E5E5E5, focus → accent
   Corners:    rounded-lg (8px)
   ======================================================================== */

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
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
        <textarea
          id={id}
          ref={ref}
          className={cn(
            "w-full min-h-[120px] px-3 py-2 rounded-lg border border-border bg-surface font-mono text-sm text-primary placeholder:text-secondary/50",
            "transition-colors duration-200 resize-y",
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

Textarea.displayName = "Textarea";
