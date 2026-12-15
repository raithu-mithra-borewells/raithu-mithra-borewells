import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownToLine,
  ArrowRight,
  Drill,
  Hammer,
  Home,
  Phone,
  PlusCircle,
  Sprout,
  Truck,
  Wind,
} from "lucide-react";
import { BUSINESS, ServiceItem } from "@/lib/business-data";
import { IllustrativeBadge } from "./IllustrativeBadge";

const ICON_MAP = {
  Drill,
  Sprout,
  Home,
  PlusCircle,
  ArrowDownToLine,
  Hammer,
  Wind,
  Truck,
};

interface ServiceCardProps {
  service: ServiceItem;
  learnMoreHref?: string;
}

export function ServiceCard({
  service,
  learnMoreHref = `/services#${service.slug}`,
}: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-industrial-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/65 via-transparent to-transparent" />
        <IllustrativeBadge className="absolute left-3 top-3" />
        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-navy shadow-sm">
          <Icon className="h-5 w-5 text-borewell" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold text-navy group-hover:text-borewell transition-colors">
          {service.title}
        </h3>
        <p className="font-telugu text-xs font-semibold text-forest mt-0.5">
          {service.teluguTitle}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          {service.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-industrial-border pt-4">
          <Link
            href={learnMoreHref}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-borewell hover:text-navy transition-colors"
          >
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-white hover:bg-accent-hover transition-colors"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </article>
  );
}
