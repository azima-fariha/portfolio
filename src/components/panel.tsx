import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Panel({
  children,
  className,
  as: Component = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}) {
  return (
    <Component
      className={cn(
        "rounded-3xl border border-border bg-surface p-6 sm:p-8",
        className,
      )}
    >
      {children}
    </Component>
  );
}
