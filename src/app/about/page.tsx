import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import {
  BUSINESS,
  CONFIRMED_SERVICE_AREAS,
  WHY_CHOOSE_US,
} from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { OwnerProfileCard } from "@/components/OwnerProfileCard";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title: "About Us | Warangal & Tarigoppula Contractors",
  description:
    "Learn about Raithu Mithra Borewells led by Ch. Sudhaker in Tarigoppula, Warangal, Telangana. Serving farmers and homeowners across Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial.",
  path: "/about",
  keywords: [
    "Raithu Mithra Borewells Tarigoppula",
    "Borewell Drilling Contractors in Warangal",
    "Ch. Sudhaker Borewells",
  ],
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            About {BUSINESS.name}
          </h1>
          <p className="font-telugu text-lg font-semibold text-accent">
            {BUSINESS.teluguName} — {BUSINESS.heroTeluguHeading}
          </p>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            A dedicated borewell drilling contractor anchored in Tarigoppula,
            Warangal, helping farmers and families access dependable groundwater
            with well-maintained DTH and compressor drilling rigs.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <OwnerProfileCard />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Serving Farmers & Homeowners Across the Warangal Region
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Operating from <strong>{BUSINESS.address}</strong> under the
              direct coordination of <strong>{BUSINESS.contactPerson}</strong>,{" "}
              {BUSINESS.name} focuses on straightforward, reliable borewell
              drilling execution.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Telangana’s hard-rock granite formations and varying overburden
              soil layers require experienced operators, strong hydraulic rigs,
              and steady compressed air pressure. We prepare every site
              methodically—confirming rig approach clearance, stabilizing the
              vehicle cleanly, installing casing where soil needs support, and
              drilling straight to target depth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-industrial-border bg-industrial-bg p-5">
              <div className="flex items-start gap-3">
                <UserCheck className="h-5 w-5 text-borewell shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Contact Person
                  </p>
                  <p className="font-bold text-navy">{BUSINESS.contactPerson}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-borewell shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Phone Number
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-bold text-borewell hover:underline"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>
              <div className="sm:col-span-2 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-borewell shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Office Base
                  </p>
                  <p className="text-sm font-semibold text-navy">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phone}</span>
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg border-y border-industrial-border">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Our Operating Principles
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Every agricultural or residential site receives personal attention
              from initial enquiry to borehole handover.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card"
              >
                <ShieldCheck className="h-7 w-7 text-forest mb-3" />
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-page flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Confirmed Service Locations
            </h2>
            <p className="text-base text-slate-600">
              We actively mobilize our borewell machines across five confirmed
              locations in and around Warangal:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {CONFIRMED_SERVICE_AREAS.map((area) => (
                <li
                  key={area.slug}
                  className="flex items-center gap-2 text-sm font-bold text-navy"
                >
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                  <span>
                    {area.name} ({area.teluguName})
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-bold text-white hover:bg-borewell transition-colors"
            >
              <MapPin className="h-4 w-4" />
              <span>View Service Areas</span>
            </Link>
            <Link
              href="/borewell-machine"
              className="inline-flex items-center gap-2 rounded-xl border border-industrial-border bg-industrial-bg px-5 py-3.5 text-sm font-bold text-navy hover:border-borewell transition-colors"
            >
              <Truck className="h-4 w-4" />
              <span>View Borewell Machines</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
