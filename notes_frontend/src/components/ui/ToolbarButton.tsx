"use client";

import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
};

/**
 * A small button styled for toolbars and actions.
 */
export default function ToolbarButton({ variant = "primary", className, ...props }: Props) {
  const base =
    "inline-flex items-center justify-center gap-1.5 rounded-md text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants: Record<NonNullable<Props["variant"]>, string> = {
    primary: "bg-[var(--color-primary)] text-white hover:brightness-110 px-3 py-1.5",
    secondary: "bg-[var(--color-secondary)] text-white hover:brightness-110 px-3 py-1.5",
    danger: "bg-[var(--color-error)] text-white hover:brightness-110 px-3 py-1.5",
    ghost: "text-[var(--color-text)] hover:bg-black/5 px-2 py-1.5",
  };

  return <button className={`${base} ${variants[variant]} ${className || ""}`} {...props} />;
}
