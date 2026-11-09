import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Divider — Thin horizontal rule
   ========================================================================
   Uses the design system border token for consistent visual separation.
   ======================================================================== */

interface DividerProps {
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({ className }) => {
  return <hr className={cn("border-t border-border", className)} />;
};
