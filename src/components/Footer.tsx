import Link from "next/link";
import { MapPin, MessageCircle, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CookieSettingsButton } from "./CookieSettingsButton";
import {
  BUSINESS,
  CONFIRMED_SERVICE_AREAS,
  CONFIRMED_SERVICES,
} from "@/lib/business-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-slate-200 border-t border-white/10 pb-20 lg:pb-0">
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-2">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              Trusted borewell drilling contractors in Tarigoppula, Warangal,
              serving farmers, agricultural lands, and residential plots across
              neighbouring Telangana mandals.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phone}</span>
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 pt-1">
              <strong className="text-slate-200">Confirmed Service Areas:</strong>{" "}
              {CONFIRMED_SERVICE_AREAS.map(
                (a) => `${a.name} (${a.teluguName})`
              ).join(" • ")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Borewell Drilling", href: "/borewell-drilling" },
                { label: "Borewell Machine", href: "/borewell-machine" },
                { label: "Projects / Gallery", href: "/projects" },
                { label: "Service Areas", href: "/service-areas" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Policies &amp; Security
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "DPDP Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms-and-conditions" },
                { label: "Service Disclaimer", href: "/disclaimer" },
                { label: "Cookie Policy", href: "/cookie-policy" },
                { label: "Accessibility Statement", href: "/accessibility" },
                { label: "DPDP Rights & Data Deletion", href: "/data-deletion" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>

          {/* Contact & Services Summary */}
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Business &amp; Security Contact
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <UserCheck className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Contact Person:</strong>{" "}
                    {BUSINESS.contactPerson}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-white hover:text-accent transition-colors"
                  >
                    {BUSINESS.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>{BUSINESS.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <Link
                    href="/.well-known/security.txt"
                    className="text-xs text-slate-300 hover:text-accent"
                  >
                    Security Contact (security.txt)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Confirmed Services ({CONFIRMED_SERVICES.length})
              </h4>
              <p className="text-xs leading-relaxed text-slate-400">
                {CONFIRMED_SERVICES.map((s) => s.title).join(" • ")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-navy-dark/80">
        <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BUSINESS.name} ({BUSINESS.teluguName}). All
            rights reserved.
          </p>
          <p>
            Tarigoppula, Warangal, Telangana {BUSINESS.postalCode} •{" "}
            <Link href="/privacy-policy" className="hover:text-accent">
              Privacy
            </Link>{" "}
            •{" "}
            <Link href="/terms-and-conditions" className="hover:text-accent">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
