import Link from "next/link";
import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Cookie and browser storage policy for Raithu Mithra Borewells, including strictly necessary security cookies and Cookie Consent Manager controls.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPageShell
      title="Cookie Policy"
      subtitle={`Details on how ${BUSINESS.name} uses cookies and browser storage for security verification and remembering your consent choices.`}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Cookie Policy", path: "/cookie-policy" },
      ]}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          1. What Cookies &amp; Storage We Use
        </h2>
        <p>
          We follow a minimal-data approach and do not run third-party
          advertising trackers on this website.
        </p>
        <div className="overflow-x-auto rounded-xl border border-industrial-border">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-industrial-bg text-navy font-bold">
              <tr>
                <th className="p-3 border-b border-industrial-border">Name</th>
                <th className="p-3 border-b border-industrial-border">Category</th>
                <th className="p-3 border-b border-industrial-border">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-border">
              <tr>
                <td className="p-3 font-mono">rmb_cookie_consent</td>
                <td className="p-3 font-semibold text-forest">Essential</td>
                <td className="p-3">
                  Stores your cookie preference choice (180 days) so the consent
                  banner does not reappear on every visit.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono">rmb_cookie_preferences_v1</td>
                <td className="p-3 font-semibold text-forest">Essential (LocalStorage)</td>
                <td className="p-3">
                  Stores timestamped preference toggles selected inside the
                  Cookie Consent Manager.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono">Cloudflare Turnstile (if enabled)</td>
                <td className="p-3 font-semibold text-forest">Security</td>
                <td className="p-3">
                  Used only on enquiry and privacy forms to distinguish human
                  visitors from automated spam bots.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-navy">
          2. Managing Your Cookie Preferences
        </h2>
        <p>
          You can adjust or withdraw optional cookie preferences at any time by
          clicking <strong>&quot;Cookie Settings&quot;</strong> in the website
          footer, or by clearing cookies in your browser settings. Read our{" "}
          <Link
            href="/privacy-policy"
            className="font-bold text-borewell hover:underline"
          >
            Privacy Policy
          </Link>{" "}
          for more details.
        </p>
      </section>
    </LegalPageShell>
  );
}
