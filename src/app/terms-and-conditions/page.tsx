import Link from "next/link";
import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Website usage terms and service booking conditions for Raithu Mithra Borewells in Tarigoppula, Warangal, Telangana.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      subtitle={`Terms governing the use of the ${BUSINESS.name} website and online borewell drilling enquiry submissions.`}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Terms & Conditions", path: "/terms-and-conditions" },
      ]}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing this website or submitting an enquiry to{" "}
          <strong>{BUSINESS.name}</strong> ({BUSINESS.teluguName}), you agree to
          these Terms &amp; Conditions and our{" "}
          <Link
            href="/privacy-policy"
            className="font-bold text-borewell hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          2. Enquiries &amp; Service Estimates
        </h2>
        <p>
          Submitting an online enquiry or calling {BUSINESS.phone} initiates a
          consultation with {BUSINESS.contactPerson}. Any borewell drilling
          work, casing pipe selection, depth plan, and pricing are confirmed
          directly with the customer based on site inspection, soil strata,
          and rig access conditions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          3. Site Access &amp; Customer Responsibilities
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Customers must confirm safe approach road width and overhead line
            clearance before truck-mounted drilling equipment is dispatched.
          </li>
          <li>
            Customers are responsible for securing any locally required
            permissions or site boundary approvals before drilling begins.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          4. Acceptable Website Use
        </h2>
        <p>
          You agree not to submit false enquiries, automated spam, or attempt to
          bypass security controls, CAPTCHA verification, or server endpoints.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          5. Governing Law
        </h2>
        <p>
          These terms are governed by the laws of India, with jurisdiction
          applicable in Warangal, Telangana.
        </p>
      </section>
    </LegalPageShell>
  );
}
