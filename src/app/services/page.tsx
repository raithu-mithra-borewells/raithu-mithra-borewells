import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Truck,
} from "lucide-react";
import { BUSINESS, CONFIRMED_SERVICES } from "@/lib/business-data";
import { buildMetadata, getServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IllustrativeBadge } from "@/components/IllustrativeBadge";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title:
    "Borewell Drilling Services in Warangal | Agricultural, Residential & DTH",
  description:
    "Confirmed borewell services by Raithu Mithra Borewells: Borewell Drilling Service, Agricultural Borewell Drilling, Residential Borewell Drilling, New & Deep Borewell Drilling, DTH, Compressor & Borewell Machine Service.",
  path: "/services",
  keywords: [
    "Borewell Drilling Service",
    "Agricultural Borewell Drilling",
    "Residential Borewell Drilling",
    "New Borewell Drilling",
    "Deep Borewell Drilling",
    "DTH Borewell Drilling",
    "Compressor Borewell Drilling",
    "Borewell Machine Service",
  ],
});

export default function ServicesPage() {
  const serviceSchemas = CONFIRMED_SERVICES.map((s) =>
    getServiceSchema(s.title, s.details, `/services#${s.slug}`)
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchemas) }}
      />

      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Confirmed Borewell Drilling Services
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Raithu Mithra Borewells provides dedicated agricultural,
            residential, DTH, deep, and compressor borewell drilling services
            across Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and
            Cherial.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/borewell-drilling"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/25 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
            >
              <span>Borewell Drilling Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/borewell-machine"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/25 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
            >
              <Truck className="h-4 w-4" />
              <span>Borewell Machine Fleet</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg">
        <div className="container-page space-y-8">
          {CONFIRMED_SERVICES.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 overflow-hidden rounded-2xl border border-industrial-border bg-white shadow-card"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] lg:col-span-5 bg-slate-100 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover"
                  />
                  <IllustrativeBadge className="absolute left-3 top-3" />
                </div>

                <div
                  className={`p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-borewell-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-borewell">
                      Confirmed Service 0{index + 1}
                    </span>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-navy">
                      {service.title}
                    </h2>
                    <p className="font-telugu text-sm font-bold text-forest mt-1">
                      {service.teluguTitle}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {service.details}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm font-semibold text-navy"
                        >
                          <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-industrial-border pt-5">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {BUSINESS.phone}</span>
                    </a>
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-borewell hover:text-navy ml-auto"
                    >
                      <span>Request Site Quote</span>
                      <ArrowRight className="h-4 w-4" />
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
