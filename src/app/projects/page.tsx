import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectGalleryClient } from "@/components/ProjectGalleryClient";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title: "Projects & Borewell Gallery in Warangal",
  description:
    "Explore the Raithu Mithra Borewells project gallery showcasing borewell drilling, agricultural borewell setups, residential borewell rigs, DTH machinery, and site work visuals.",
  path: "/projects",
  keywords: [
    "Borewell Projects Warangal",
    "Borewell Drilling Gallery",
    "Agricultural Borewell Projects",
    "Residential Borewell Projects",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Projects / Gallery", path: "/projects" },
            ]}
          />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                Projects & Machinery Gallery
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Borewell Drilling Projects & Site Gallery
              </h1>
              <p className="font-telugu text-lg font-semibold text-accent">
                {BUSINESS.teluguName} — బోర్‌వెల్ డ్రిల్లింగ్ మరియు యంత్రాల గ్యాలరీ
              </p>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                Browse borewell drilling setups, agricultural and residential
                drilling operations, hydraulic rigs, compressor units, and drill
                pipe staging across our work categories.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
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
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg">
        <div className="container-page">
          <ProjectGalleryClient />

          {/* Bottom Enquiry Card */}
          <div className="mt-14 rounded-2xl border border-industrial-border bg-white p-6 sm:p-10 shadow-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl font-extrabold text-navy">
                Planning a Borewell at Your Farm or House Plot?
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Contact {BUSINESS.contactPerson} directly to discuss rig
                availability and site requirements in Tarigoppula, Chinna
                Pendayala, Husnabad, Jangaon, or Cherial.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now: {BUSINESS.phone}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-borewell transition-colors"
              >
                <span>Submit Enquiry Form</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
