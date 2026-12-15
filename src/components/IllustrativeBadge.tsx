import { Info } from "lucide-react";

interface IllustrativeBadgeProps {
  className?: string;
}

export function IllustrativeBadge({ className = "" }: IllustrativeBadgeProps) {
  return (
    <span
      title="Illustrative visual representation — actual Raithu Mithra Borewells site photographs can replace this placeholder"
      className={`inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm ${className}`}
    >
      <Info className="h-3 w-3 text-accent shrink-0" aria-hidden="true" />
      <span>Illustrative Visual</span>
    </span>
  );
}
