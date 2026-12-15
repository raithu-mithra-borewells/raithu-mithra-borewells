import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  BUSINESS,
  CONFIRMED_SERVICES,
  DRILLING_PROCESS_STEPS,
  FAQS,
} from "@/lib/business-data";
import { buildMetadata, getFaqSchema, getServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IllustrativeBadge } from "@/components/IllustrativeBadge";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title:
    "Borewell Drilling Contractors in Warangal | DTH, Deep & Compressor Drilling",
  description:
    "Agricultural borewell drilling, residential borewell drilling, new borewell drilling, deep borewell drilling, DTH and compressor borewell drilling by Raithu Mithra Borewells in Warangal.",
  path: "/borewell-drilling",
  keywords: [
    "Borewell Drilling Contractors",
    "DTH Borewell Drilling",
    "Deep Borewell Drilling",
    "Compressor Borewell Drilling",
    "Agricultural Borewell Drilling",
    "Residential Borewell Drilling",
  ],
});

export default function BorewellDrillingPage() {
  const drillingServices = CONFIRMED_SERVICES.filter(
    (s) => s.slug !== "borewell-machine-service"
  );
  const serviceSchema = getServiceSchema(
    "Borewell Drilling Service",
    "Agricultural, residential, new, deep, DTH, and compressor borewell drilling in Tarigoppula, Warangal and nearby areas.",
    "/borewell-drilling"
  );
  const faqSchema = getFaqSchema(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, faqSchema]),
        }}
      />

      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "Borewell Drilling", path: "/borewell-drilling" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Borewell Drilling Services in Warangal & Nearby Areas
          </h1>
          <p className="font-telugu text-lg font-semibold text-accent">
            {BUSINESS.heroTeluguHeading}
          </p>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            From agricultural irrigation points in open fields to residential
            house plot borewells, Raithu Mithra Borewells executes DTH and
            compressor drilling with disciplined rig setup and casing care.
          </p>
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
      </section>

      {/* Agricultural vs Residential Focus */}
      <section className="section-padding bg-white">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-industrial-border bg-industrial-bg/40 shadow-card">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/agri-borewell.jpg"
                alt="Illustrative agricultural borewell drilling in crop fields"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <IllustrativeBadge className="absolute left-3 top-3" />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <span className="inline-block rounded-full bg-forest-light px-3 py-1 text-xs font-bold uppercase text-forest">
                Farmland Irrigation
              </span>
              <h2 className="text-2xl font-extrabold text-navy">
                Agricultural Borewell Drilling
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Built for farmers across Tarigoppula, Chinna Pendayala,
                Husnabad, Jangaon, and Cherial. Our rigs navigate farm approach
                tracks and execute deep DTH drilling into hard-rock aquifers.
              </p>
              <ul className="space-y-2 pt-2 text-sm font-semibold text-navy">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest" />
                  <span>Overburden casing for loose agricultural soil</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest" />
                  <span>High-pressure compressor clearing for rock layers</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-industrial-border bg-industrial-bg/40 shadow-card">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/residential-borewell.jpg"
                alt="Illustrative residential borewell drilling rig on house plot"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <IllustrativeBadge className="absolute left-3 top-3" />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <span className="inline-block rounded-full bg-borewell-light px-3 py-1 text-xs font-bold uppercase text-borewell">
                Domestic Water Supply
              </span>
              <h2 className="text-2xl font-extrabold text-navy">
                Residential Borewell Drilling
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Planned carefully for independent houses and residential plots,
                ensuring clean alignment beside boundary walls and organized
                casing pipe handling.
              </p>
              <ul className="space-y-2 pt-2 text-sm font-semibold text-navy">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-borewell" />
                  <span>Careful rig positioning on residential plots</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-borewell" />
                  <span>Direct scheduling with Ch. Sudhaker</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Drilling Methods */}
      <section className="section-padding bg-industrial-bg border-y border-industrial-border">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Drilling Capabilities Covered
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Every confirmed borewell drilling method delivered by our fleet.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {drillingServices.map((service) => (
              <div
                key={service.slug}
                className="rounded-2xl border border-industrial-border bg-white p-6 shadow-card"
              >
                <h3 className="text-lg font-extrabold text-navy">
                  {service.title}
                </h3>
                <p className="font-telugu text-xs font-bold text-forest mt-0.5">
                  {service.teluguTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.details}
                </p>
                <Link
                  href={`/services#${service.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-borewell hover:text-navy"
                >
                  <span>Service Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Our 4-Step Drilling Process
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DRILLING_PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-industrial-border bg-industrial-bg/50 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-extrabold text-white">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-industrial-bg border-t border-industrial-border">
        <div className="container-page max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy text-center mb-8">
            Borewell Drilling FAQs
          </h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
