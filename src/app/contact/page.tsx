import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { BUSINESS, CONFIRMED_SERVICE_AREAS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us | Call Ch. Sudhaker – 9949342474",
  description:
    "Contact Raithu Mithra Borewells at Near Main Road, Tarigoppula, Warangal, Telangana 506224. Call Ch. Sudhaker on 9949342474 or WhatsApp for borewell drilling enquiries.",
  path: "/contact",
  keywords: [
    "Contact Raithu Mithra Borewells",
    "Borewell Drilling Near Me Tarigoppula",
    "Ch. Sudhaker 9949342474",
  ],
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact {BUSINESS.name}
          </h1>
          <p className="font-telugu text-lg font-semibold text-accent">
            {BUSINESS.teluguName} — సంప్రదించండి: {BUSINESS.phone}
          </p>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Reach out to {BUSINESS.contactPerson} for agricultural or
            residential borewell drilling enquiries across Tarigoppula, Chinna
            Pendayala, Husnabad, Jangaon, and Cherial.
          </p>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Business Information Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-industrial-border bg-white p-6 sm:p-8 shadow-card space-y-6">
              <div>
                <span className="inline-block rounded-full bg-borewell-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-borewell">
                  Direct Contact Details
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-navy">
                  {BUSINESS.name}
                </h2>
                <p className="font-telugu text-base font-bold text-forest">
                  {BUSINESS.teluguName}
                </p>
              </div>

              <div className="space-y-4 border-y border-industrial-border py-5">
                <div className="flex items-start gap-3">
                  <UserCheck className="h-5 w-5 text-borewell shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Contact Person
                    </p>
                    <p className="text-base font-bold text-navy">
                      {BUSINESS.contactPerson}
                    </p>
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
                      className="text-xl font-extrabold text-borewell hover:underline"
                    >
                      {BUSINESS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-borewell shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Address
                    </p>
                    <p className="text-sm font-medium leading-relaxed text-slate-700">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS.phone}</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-forest-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card">
              <h3 className="text-base font-extrabold text-navy mb-3">
                Confirmed Service Locations
              </h3>
              <ul className="space-y-2">
                {CONFIRMED_SERVICE_AREAS.map((area) => (
                  <li
                    key={area.slug}
                    className="flex items-center gap-2 text-sm font-semibold text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                    <span>
                      {area.name} ({area.teluguName})
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card space-y-2.5">
              <div className="flex items-center gap-2 text-navy">
                <ShieldCheck className="h-5 w-5 text-forest" />
                <h3 className="text-base font-extrabold">
                  DPDP Grievance Redressal &amp; Privacy Rights
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Contact <strong>{BUSINESS.contactPerson}</strong> directly by
                phone or WhatsApp at{" "}
                <a
                  href={BUSINESS.phoneHref}
                  className="font-bold text-borewell hover:underline"
                >
                  {BUSINESS.phone}
                </a>{" "}
                for personal data access, correction, consent withdrawal, or
                deletion requests.
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
                <Link
                  href="/data-deletion"
                  className="text-borewell hover:underline"
                >
                  Open DPDP Data Rights Portal →
                </Link>
                <Link
                  href="/privacy-policy"
                  className="text-borewell hover:underline"
                >
                  DPDP Privacy Policy →
                </Link>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
