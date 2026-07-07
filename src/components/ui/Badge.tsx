import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "steel" | "signal";
};

const tones = {
  neutral: "border-border bg-transparent text-muted-foreground",
  steel: "border-steel/25 bg-transparent text-steel",
  signal: "border-signal/25 bg-transparent text-signal",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
