import * as React from "react";
import { cn } from "@/lib/utils";

const Badge = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & {
    variant?: "default" | "success" | "warning" | "danger" | "info" | "outline";
  }
>(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "bg-zinc-800 text-zinc-300 border-zinc-700",
    success: "bg-emerald-900/40 text-emerald-400 border-emerald-700/50",
    warning: "bg-amber-900/40 text-amber-400 border-amber-700/50",
    danger: "bg-red-900/40 text-red-400 border-red-700/50",
    info: "bg-blue-900/40 text-blue-400 border-blue-700/50",
    outline: "bg-transparent text-zinc-300 border-zinc-600",
  };

  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
});
Badge.displayName = "Badge";

export { Badge };
