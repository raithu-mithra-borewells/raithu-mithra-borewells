"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  UserCheck,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS } from "@/lib/business-data";

const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Borewell Services", href: "/services" },
      { label: "Borewell Drilling", href: "/borewell-drilling" },
      { label: "Borewell Machine", href: "/borewell-machine" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") {
      return (
        pathname.startsWith("/services") ||
        pathname.startsWith("/borewell-drilling") ||
        pathname.startsWith("/borewell-machine")
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-industrial-border bg-white/95 backdrop-blur-md">
      {/* Top Corporate Bar */}
      <div className="bg-navy text-white text-xs">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>{BUSINESS.address}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-200">
              <UserCheck className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>Contact: {BUSINESS.contactPerson}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-accent transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span>{BUSINESS.phone}</span>
            </a>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="container-page flex min-h-[4.5rem] items-center justify-between gap-4">
        <BrandLogo variant="dark" />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);
            if (item.children) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-borewell-light text-navy"
                          : "text-slate-700 hover:bg-industrial-bg hover:text-navy"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    </Link>
                  </div>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-56">
                      <div className="rounded-xl border border-industrial-border bg-white p-1.5 shadow-card">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setServicesOpen(false)}
                            className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                              pathname === child.href
                                ? "bg-borewell-light text-navy font-semibold"
                                : "text-slate-700 hover:bg-industrial-bg hover:text-navy"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-borewell-light text-navy"
                    : "text-slate-700 hover:bg-industrial-bg hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-forest/25 bg-forest-light px-3.5 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>Call {BUSINESS.phone}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-industrial-border p-2.5 text-navy hover:bg-industrial-bg transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-industrial-border bg-white">
          <nav
            aria-label="Mobile Navigation"
            className="container-page flex flex-col gap-1 py-4"
          >
            {PRIMARY_NAV.map((item) => (
              <div key={item.href} className="flex flex-col">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors ${
                    isActive(item.href)
                      ? "bg-borewell-light text-navy"
                      : "text-slate-700 hover:bg-industrial-bg"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-industrial-border pl-3">
                    {item.children
                      .filter((c) => c.href !== "/services")
                      .map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className={`rounded-lg px-3 py-2 text-sm font-medium ${
                            pathname === child.href
                              ? "text-borewell font-semibold"
                              : "text-slate-600 hover:text-navy"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-industrial-border pt-4">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
