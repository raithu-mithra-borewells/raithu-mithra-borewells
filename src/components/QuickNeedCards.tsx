import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  CircleDot,
  Home,
  IndianRupee,
  Phone,
  Sprout,
} from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

const QUICK_NEEDS = [
  {
    title: "I need a new borewell",
    telugu: "కొత్త బోర్‌వెల్ కావాలి",
    cta: "New drilling",
    href: "/services#new-borewell-drilling",
    icon: CircleDot,
    iconColor: "text-navy",
    iconBg: "bg-slate-100",
  },
  {
    title: "Farm / crop borewell",
    telugu: "వ్యవసాయ బోర్‌వెల్ కావాలి",
    cta: "Agri drilling",
    href: "/services#agricultural-borewell-drilling",
    icon: Sprout,
    iconColor: "text-forest",
    iconBg: "bg-forest-light",
  },
  {
    title: "Home / plot borewell",
    telugu: "ఇంటికి బోర్‌వెల్ కావాలి",
    cta: "Home drilling",
    href: "/services#residential-borewell-drilling",
    icon: Home,
    iconColor: "text-borewell",
    iconBg: "bg-borewell-light",
  },
  {
    title: "Deep rock drilling",
    telugu: "లోతైన బోర్‌వెల్ కావాలి",
    cta: "Deep drilling",
    href: "/services#deep-borewell-drilling",
    icon: ArrowDownToLine,
    iconColor: "text-slate-700",
    iconBg: "bg-slate-100",
  },
  {
    title: "I just want to know the price",
    telugu: "ధర ఎంత అవుతుంది?",
    cta: "Get estimate",
    href: "/contact",
    icon: IndianRupee,
    iconColor: "text-accent-hover",
    iconBg: "bg-accent-light",
  },
];

export function QuickNeedCards() {
  return (
    <section
      aria-label="Quick Borewell Requirement Selector"
      className="border-b border-industrial-border bg-industrial-bg/70 py-10 sm:py-12"
    >
      <div className="container-page">
        <p className="font-telugu text-center text-sm sm:text-base font-bold text-accent-hover mb-6">
          మీ అవసరానికి దగ్గరగా ఉన్నదాన్ని ఎంచుకోండి
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {QUICK_NEEDS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col items-center justify-between rounded-2xl border border-industrial-border bg-white p-5 sm:p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-borewell/50 hover:shadow-card"
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="text-[15px] font-extrabold leading-snug text-navy">
                    {item.title}
                  </h2>
                  <p className="font-telugu mt-1.5 text-sm font-bold text-accent-hover">
                    {item.telugu}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-accent-hover group-hover:text-borewell transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          Still not sure?{" "}
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1 font-extrabold text-navy hover:text-borewell hover:underline"
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Call {BUSINESS.phone}</span>
          </a>{" "}
          and describe your requirement in your own words — {BUSINESS.contactPerson}{" "}
          will guide you on what is needed.
        </p>
      </div>
    </section>
  );
}
