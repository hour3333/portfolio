import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Card — Design System Component
   ========================================================================
   Surface:    #FFFFFF on #FAFAFA background
   Borders:    thin (1px), #E5E5E5
   Corners:    rounded-xl (12px)
   Shadows:    minimal (shadow-xs → shadow-sm on hover)
   ======================================================================== */

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface shadow-xs p-6 transition-shadow duration-200 hover:shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn("flex flex-col space-y-1.5 pb-4", className)} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <h3
      className={cn("text-lg font-sans font-bold leading-none tracking-tight text-primary", className)}
      {...props}
    >
      {children}
    </h3>
  );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <p
      className={cn("text-sm font-mono text-secondary mt-1", className)}
      {...props}
    >
      {children}
    </p>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return <div className={cn("pt-0", className)} {...props}>{children}</div>;
};
