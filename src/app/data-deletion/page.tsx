import Link from "next/link";
import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DataDeletionForm } from "@/components/DataDeletionForm";
import { MapPin, Phone, ShieldCheck, UserCheck } from "lucide-react";

export const metadata = buildMetadata({
  title: "DPDP Data Rights, Consent Withdrawal & Deletion",
  description:
    "Exercise your rights under India's DPDP Act, 2023: access data summary, correct or erase personal data, withdraw consent, and contact Grievance Redressal for Raithu Mithra Borewells.",
  path: "/data-deletion",
});

export default function DataDeletionPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "DPDP Privacy Policy", path: "/privacy-policy" },
              { name: "DPDP Data Rights", path: "/data-deletion" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            DPDP Data Rights &amp; Grievance Redressal
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Access a summary of your enquiry data, correct inaccurate details,
            withdraw consent, or request deletion under India&apos;s Digital
            Personal Data Protection (DPDP) Act, 2023.
          </p>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card space-y-4">
              <div className="flex items-center gap-2 text-navy">
                <ShieldCheck className="h-5 w-5 text-forest" />
                <h2 className="text-lg font-extrabold">
                  Grievance Redressal Contact (Section 13)
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                To prevent unauthorized access or deletion of another
                customer&apos;s data, requests are verified against the phone
                number shared in the original enquiry.
              </p>
              <ul className="space-y-3 border-t border-industrial-border pt-4 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <UserCheck className="h-4 w-4 text-borewell shrink-0 mt-0.5" />
                  <span>
                    <strong>Grievance Contact:</strong> {BUSINESS.contactPerson}{" "}
                    <span className="font-mono text-xs bg-industrial-bg px-1 py-0.5 rounded">
                      [Confirm designated Grievance Officer]
                    </span>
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
              <p className="border-t border-industrial-border pt-3 text-xs leading-relaxed text-slate-500">
                Unresolved grievances may be escalated to the{" "}
                <strong>Data Protection Board of India (DPBI)</strong> once
                substantive Data Fiduciary obligations commence on 13 May 2027
                under the DPDP Rules, 2025. See{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-borewell hover:underline"
                >
                  DPDP Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DataDeletionForm />
          </div>
        </div>
      </section>
    </>
  );
}
