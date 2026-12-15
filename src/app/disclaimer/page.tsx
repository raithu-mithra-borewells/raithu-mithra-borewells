import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata = buildMetadata({
  title: "Service Disclaimer",
  description:
    "Service, groundwater, and illustrative visual disclaimer for Raithu Mithra Borewells in Warangal, Telangana.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPageShell
      title="Service & Information Disclaimer"
      subtitle={`Important notices regarding borewell drilling outcomes, geological factors, and illustrative visuals on the ${BUSINESS.name} website.`}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Disclaimer", path: "/disclaimer" },
      ]}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          1. Groundwater &amp; Geological Uncertainty
        </h2>
        <p>
          Groundwater availability, water yield, and required drilling depth
          depend entirely on natural underground rock formations, fractures,
          and seasonal water-table conditions. While {BUSINESS.name} executes
          every project using professional truck-mounted rigs, no borewell
          contractor can guarantee specific water output or exact final depth
          in advance.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          2. Illustrative Machinery &amp; Gallery Visuals
        </h2>
        <p>
          Machinery and site visuals marked with an{" "}
          <strong>&quot;Illustrative Visual&quot;</strong> label across this
          website are representative illustrations of borewell drilling
          operations and equipment until genuine field photographs of{" "}
          {BUSINESS.name} rigs and completed works are uploaded by the owner.
          The owner portrait displayed in the About section is an authentic
          photograph of {BUSINESS.contactPerson}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          3. General Information Only
        </h2>
        <p>
          Descriptions on this site are provided for general informational
          purposes. Final scope, rig suitability, casing material, and pricing
          must always be confirmed directly with {BUSINESS.contactPerson} at{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-bold text-borewell hover:underline"
          >
            {BUSINESS.phone}
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
