import Link from "next/link";
import { ReactNode } from "react";
import { MapPin, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";

interface LegalPageShellProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  lastUpdated?: string;
  children: ReactNode;
}

const COMPLIANCE_LINKS = [
  { label: "DPDP Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Service Disclaimer", href: "/disclaimer" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility Statement", href: "/accessibility" },
  { label: "DPDP Data Rights & Deletion", href: "/data-deletion" },
  { label: "Contact Us", href: "/contact" },
];

export function LegalPageShell({
  title,
  subtitle,
  breadcrumbs,
  lastUpdated = "December 15, 2026",
  children,
}: LegalPageShellProps) {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {title}
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {subtitle}
          </p>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Last Updated: {lastUpdated} • {BUSINESS.name} ({BUSINESS.teluguName})
          </p>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-industrial-border bg-white p-6 sm:p-10 shadow-card space-y-6 text-sm sm:text-base leading-relaxed text-slate-700">
              {children}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card space-y-4">
              <div className="flex items-center gap-2 text-navy">
                <ShieldCheck className="h-5 w-5 text-forest" />
                <h2 className="text-base font-extrabold">
                  Business &amp; Security Contact
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <UserCheck className="h-4 w-4 text-borewell shrink-0 mt-0.5" />
                  <span>
                    <strong>Contact Person:</strong> {BUSINESS.contactPerson}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-borewell shrink-0 mt-0.5" />
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-bold text-borewell hover:underline"
                  >
                    {BUSINESS.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-borewell shrink-0 mt-0.5" />
                  <span>{BUSINESS.address}</span>
                </li>
                <li className="text-xs text-slate-600">
                  <strong>Grievance Email:</strong>{" "}
                  <span className="font-mono bg-industrial-bg px-1 py-0.5 rounded">
                    [Insert Grievance Officer Email]
                  </span>
                </li>
              </ul>
              <p className="text-xs text-slate-500 border-t border-industrial-border pt-3">
                For DPDP data access, correction, consent withdrawal, deletion,
                or security vulnerability reports, contact{" "}
                {BUSINESS.contactPerson} at {BUSINESS.phone} or use our{" "}
                <Link
                  href="/data-deletion"
                  className="font-semibold text-borewell hover:underline"
                >
                  DPDP Data Rights Portal
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card">
              <h2 className="text-base font-extrabold text-navy mb-3">
                Compliance &amp; Policy Links
              </h2>
              <ul className="space-y-2 text-sm">
                {COMPLIANCE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg px-3 py-2 font-semibold text-slate-700 hover:bg-industrial-bg hover:text-borewell transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
