import Link from "next/link";
import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata = buildMetadata({
  title: "DPDP Privacy Policy",
  description:
    "Digital Personal Data Protection (DPDP) Act, 2023 & DPDP Rules, 2025 Privacy Policy for Raithu Mithra Borewells in Tarigoppula, Warangal, Telangana.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="DPDP Privacy Policy"
      subtitle={`Personal data protection notice, consent rights, third-party disclosures, and grievance redressal for ${BUSINESS.name} under India's Digital Personal Data Protection (DPDP) Act, 2023 and DPDP Rules, 2025.`}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "DPDP Privacy Policy", path: "/privacy-policy" },
      ]}
    >
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950">
        <strong>Implementation &amp; Placeholder Notice:</strong> This policy
        documents the privacy controls implemented on this website. Fields marked
        in brackets (such as{" "}
        <span className="font-mono">[Insert ...]</span>) are placeholders
        requiring confirmation from the business owner before claiming full
        statutory operational compliance.
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          1. Data Fiduciary Identity
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Business / Data Fiduciary Name:</strong> {BUSINESS.name} (
            {BUSINESS.teluguName})
          </li>
          <li>
            <strong>Contact Person:</strong> {BUSINESS.contactPerson}
          </li>
          <li>
            <strong>Address:</strong> {BUSINESS.address}
          </li>
          <li>
            <strong>Phone:</strong>{" "}
            <a
              href={BUSINESS.phoneHref}
              className="font-bold text-borewell hover:underline"
            >
              {BUSINESS.phone}
            </a>
          </li>
          <li>
            <strong>Legal Entity / Registration Details:</strong>{" "}
            <span className="font-mono text-xs bg-industrial-bg px-1.5 py-0.5 rounded">
              [Insert Proprietorship / Business Registration Details, if
              applicable]
            </span>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          2. DPDP Act, 2023 &amp; DPDP Rules, 2025 Commencement Schedule
        </h2>
        <p>
          The Government of India notified the{" "}
          <strong>DPDP Rules, 2025</strong> (G.S.R. 846(E)) on{" "}
          <strong>13 November 2025</strong> with a three-phase commencement
          schedule:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Phase 1 (13 November 2025 — In Force):</strong> Definitions
            and establishment of the Data Protection Board of India (DPBI).
          </li>
          <li>
            <strong>Phase 2 (13 November 2026 — In Force):</strong> Consent
            Manager registration and related framework rules.
          </li>
          <li>
            <strong>Phase 3 (13 May 2027 — Scheduled Commencement):</strong>{" "}
            Substantive Data Fiduciary obligations (Notice under Section 5,
            Consent &amp; Withdrawal under Section 6, Security &amp; Retention
            under Section 8, Right to Access under Section 11, Correction &amp;
            Erasure under Section 12, and Grievance Redressal under Section 13).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          3. Personal Data Collection Notice (Section 5)
        </h2>
        <p>
          Before collecting your personal data through our enquiry or privacy
          request forms, we provide an itemized notice specifying:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Personal Data Collected:</strong> Full name, mobile phone
            number, village/mandal location, selected borewell service, and
            optional site notes.
          </li>
          <li>
            <strong>Purpose of Processing:</strong> Evaluating site approach,
            responding by phone/WhatsApp ({BUSINESS.phone}), and scheduling
            borewell drilling rigs. Because this is a static website, forms
            prepare your enquiry directly on your device for WhatsApp or phone
            submission rather than storing records in a remote web database.
          </li>
          <li>
            <strong>Manner of Exercising Rights:</strong> Submit a request at{" "}
            <Link
              href="/data-deletion"
              className="font-bold text-borewell hover:underline"
            >
              /data-deletion
            </Link>{" "}
            or call {BUSINESS.contactPerson} at {BUSINESS.phone}.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          4. Consent &amp; Separate Optional Marketing Consent (Section 6)
        </h2>
        <p>
          All form consent checkboxes on this website are{" "}
          <strong>unchecked by default</strong> and require clear affirmative
          action:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Service Enquiry Consent (Required for Enquiry):</strong>{" "}
            Used strictly to contact you regarding your requested borewell
            drilling service.
          </li>
          <li>
            <strong>Optional Marketing Consent (Separate &amp; Unbundled):</strong>{" "}
            Used only if you separately opt in to receive seasonal borewell
            service updates or promotional offers. Declining marketing consent
            does not affect your ability to submit a service enquiry.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          5. Your Rights as a Data Principal (Sections 6(4), 11, 12 &amp; 13)
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Right to Withdraw Consent (Section 6(4)):</strong> Withdraw
            service or marketing consent at any time with ease comparable to
            giving consent via{" "}
            <Link
              href="/data-deletion"
              className="font-bold text-borewell hover:underline"
            >
              Privacy Rights &amp; Consent Withdrawal
            </Link>
            .
          </li>
          <li>
            <strong>Right to Access Information (Section 11):</strong> Request a
            summary of your personal data processed by us and the identities of
            processors/third parties with whom it was shared.
          </li>
          <li>
            <strong>Right to Correction &amp; Erasure (Section 12):</strong>{" "}
            Request correction/updating of inaccurate details or deletion of
            your enquiry records (unless retention is required by law).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          6. Third-Party Data Sharing Disclosure
        </h2>
        <p>
          We do <strong>not</strong> sell or rent personal data to data brokers.
          Depending on the hosting and notification configuration enabled by the
          business owner, submitted enquiry details may be processed by the
          following infrastructure providers strictly as Data Processors:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Cloudflare Pages / Static Hosting:</strong> Serves the
            static website files over encrypted HTTPS (TLS) with security headers
            (`_headers`).
          </li>
          <li>
            <strong>WhatsApp (Meta Platforms):</strong> When you submit the
            WhatsApp enquiry form or click a WhatsApp button, your message is
            opened directly in WhatsApp to communicate with {BUSINESS.phone}.
          </li>
          <li>
            <strong>Phone Network Carrier:</strong> When you tap Call{" "}
            {BUSINESS.phone}, your device initiates a standard voice call.
          </li>
          <li>
            <strong>Additional Local Processors:</strong>{" "}
            <span className="font-mono text-xs bg-industrial-bg px-1.5 py-0.5 rounded">
              [Insert any billing/accounting software or offline partners, if
              applicable]
            </span>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          7. Data Retention &amp; Security Information (Section 8)
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Retention Schedule:</strong> Personal data is retained only
            for as long as needed to serve your enquiry and follow-up{" "}
            <span className="font-mono text-xs bg-industrial-bg px-1.5 py-0.5 rounded">
              [Confirm exact retention period, e.g., 12 months after enquiry
              closure, unless statutory retention applies]
            </span>
            , after which it is erased upon request or expiry.
          </li>
          <li>
            <strong>Technical Security Safeguards:</strong> Encrypted HTTPS
            transport (TLS), Content Security Policy (CSP) headers, strict
            input validation, honeypot &amp; CAPTCHA anti-bot verification, and
            secret management via Cloudflare Wrangler Secrets.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          8. Grievance Redressal Contact Details &amp; DPBI Escalation
        </h2>
        <p>
          To exercise your rights, withdraw consent, or file a privacy
          grievance:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Grievance Officer / Contact Person:</strong>{" "}
            {BUSINESS.contactPerson}{" "}
            <span className="font-mono text-xs bg-industrial-bg px-1.5 py-0.5 rounded">
              [Confirm if another designated Grievance Officer is appointed]
            </span>
          </li>
          <li>
            <strong>Phone:</strong>{" "}
            <a
              href={BUSINESS.phoneHref}
              className="font-bold text-borewell hover:underline"
            >
              {BUSINESS.phone}
            </a>
          </li>
          <li>
            <strong>Grievance Email:</strong>{" "}
            <span className="font-mono text-xs bg-industrial-bg px-1.5 py-0.5 rounded">
              [Insert Dedicated Grievance Email Address]
            </span>
          </li>
          <li>
            <strong>Postal Address:</strong> {BUSINESS.address}
          </li>
          <li>
            <strong>Online Portal:</strong>{" "}
            <Link
              href="/data-deletion"
              className="font-bold text-borewell hover:underline"
            >
              DPDP Data Access, Correction, Withdrawal &amp; Deletion Portal
            </Link>
          </li>
          <li>
            <strong>Response Timeline &amp; Escalation:</strong> Grievances
            will be acknowledged and resolved within{" "}
            <span className="font-mono text-xs bg-industrial-bg px-1.5 py-0.5 rounded">
              [Insert response timeline, aligned with DPDP Rules 2025 limits
              once Phase 3 commences on 13 May 2027]
            </span>
            . If you are not satisfied with our resolution, you may file a
            complaint with the{" "}
            <strong>Data Protection Board of India (DPBI)</strong> in accordance
            with Section 13 of the DPDP Act, 2023.
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
