import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
}

export function Breadcrumbs({ items, variant = "dark" }: BreadcrumbsProps) {
  const schema = getBreadcrumbSchema(items);
  const textColor =
    variant === "dark" ? "text-slate-300" : "text-slate-600";
  const activeColor = variant === "dark" ? "text-white" : "text-navy";
  const hoverColor =
    variant === "dark" ? "hover:text-accent" : "hover:text-borewell";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className={`text-xs sm:text-sm ${textColor}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 opacity-60"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span className={`font-semibold ${activeColor}`} aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={`inline-flex items-center gap-1 transition-colors ${hoverColor}`}
                  >
                    {idx === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
