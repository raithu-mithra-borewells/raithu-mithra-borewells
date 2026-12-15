import Link from "next/link";
import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata = buildMetadata({
  title: "Accessibility Statement",
  description:
    "Accessibility commitment and assistive phone support for Raithu Mithra Borewells website visitors.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalPageShell
      title="Accessibility Statement"
      subtitle={`${BUSINESS.name} is committed to making our borewell drilling information and contact channels accessible to all visitors, including farmers, elders, and assistive-technology users.`}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Accessibility Statement", path: "/accessibility" },
      ]}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          1. Accessibility Measures Implemented
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Semantic HTML &amp; Landmarks:</strong> Clear heading
            hierarchy, navigation landmarks, breadcrumb navigation, and form
            labels.
          </li>
          <li>
            <strong>Keyboard Accessibility:</strong> Interactive menus, FAQ
            accordions, gallery lightbox controls (`Escape`, `ArrowLeft`,
            `ArrowRight`), and cookie preference modals support keyboard
            operation.
          </li>
          <li>
            <strong>Readable Colour Contrast &amp; Bilingual Clarity:</strong>{" "}
            High-contrast navy, white, and slate typography paired with Telugu
            headings and service labels.
          </li>
          <li>
            <strong>Descriptive Image Alt Text:</strong> Informative alternative
            text on machinery, service, gallery, and owner images.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          2. Direct Phone &amp; WhatsApp Assistance
        </h2>
        <p>
          If you experience difficulty using any part of this website or prefer
          direct verbal assistance in Telugu or English, please call{" "}
          <strong>{BUSINESS.contactPerson}</strong> directly at{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-bold text-borewell hover:underline"
          >
            {BUSINESS.phone}
          </a>{" "}
          or message via{" "}
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-forest hover:underline"
          >
            WhatsApp
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          3. Feedback &amp; Reporting Barriers
        </h2>
        <p>
          We welcome feedback to improve website usability. You can report any
          accessibility barrier through our{" "}
          <Link
            href="/contact"
            className="font-bold text-borewell hover:underline"
          >
            Contact Us
          </Link>{" "}
          page or by calling {BUSINESS.phone}.
        </p>
      </section>
    </LegalPageShell>
  );
}
