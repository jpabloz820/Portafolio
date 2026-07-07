import { cn } from "@/lib/utils";

type TechPillProps = {
  label: string;
  className?: string;
};

export function TechPill({ label, className }: TechPillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-md border border-border bg-transparent px-2.5 font-mono text-[11px] text-muted-foreground",
        className,
      )}
    >
      {label}
    </span>
  );
}
