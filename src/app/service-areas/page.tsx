import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS, CONFIRMED_SERVICE_AREAS } from "@/lib/business-data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title:
    "Service Areas | Borewell Drilling in Tarigoppula, Husnabad, Jangaon & Cherial",
  description:
    "Confirmed borewell drilling service areas of Raithu Mithra Borewells: Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial. Call Ch. Sudhaker at 9949342474.",
  path: "/service-areas",
  keywords: [
    "Borewell Drilling in Tarigoppula",
    "Borewell Drilling in Chinna Pendayala",
    "Borewell Drilling in Husnabad",
    "Borewell Drilling in Jangaon",
    "Borewell Drilling in Cherial",
  ],
});

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Service Areas", path: "/service-areas" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Confirmed Borewell Drilling Service Areas
          </h1>
          <p className="font-telugu text-lg font-semibold text-accent">
            మా సేవా ప్రాంతాలు: తరిగొప్పుల • చిన్న పెండ్యాల • హుస్నాబాద్ • జనగామ
            • చేర్యాల
          </p>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Based near Main Road, Tarigoppula, Warangal (506224), Raithu Mithra
            Borewells operates across our confirmed regional service towns and
            surrounding agricultural villages.
          </p>
        </div>
      </section>

      {/* Quick Anchor Jump Bar */}
      <div className="border-b border-industrial-border bg-white">
        <div className="container-page flex flex-wrap items-center gap-2.5 py-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-2">
            Jump to Location:
          </span>
          {CONFIRMED_SERVICE_AREAS.map((area) => (
            <a
              key={area.slug}
              href={`#${area.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-industrial-border bg-industrial-bg px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-navy hover:border-borewell hover:text-borewell transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>
                {area.name} ({area.teluguName})
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Location Sections */}
      <section className="section-padding bg-industrial-bg">
        <div className="container-page space-y-8">
          {CONFIRMED_SERVICE_AREAS.map((area, index) => (
            <article
              key={area.slug}
              id={area.slug}
              className="scroll-mt-28 rounded-2xl border border-industrial-border bg-white p-6 sm:p-8 shadow-card"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-borewell-light px-3 py-1 text-xs font-bold text-borewell">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Area 0{index + 1}</span>
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {area.regionNote}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
                      {area.seoKeyword} — {area.name}
                    </h2>
                    <p className="font-telugu text-lg font-bold text-forest mt-1">
                      {area.teluguName} — బోర్‌వెల్ డ్రిల్లింగ్ సేవలు
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-slate-600">
                    {area.description}
                  </p>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Available Borewell Services in {area.name}:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {area.recommendedServices.map((serviceName) => (
                        <Link
                          key={serviceName}
                          href="/services"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-borewell"
                        >
                          <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                          <span>{serviceName}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl border border-industrial-border bg-industrial-bg/70 p-5 sm:p-6 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Schedule Rig in {area.name}
                  </p>
                  <p className="text-sm font-semibold text-navy">
                    Speak directly with {BUSINESS.contactPerson} for{" "}
                    {area.name} site availability and rig scheduling.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {BUSINESS.phone}</span>
                    </a>
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-industrial-border bg-white px-4 py-2.5 text-xs font-bold text-navy hover:border-borewell transition-colors"
                    >
                      <span>Book via Enquiry Form</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
