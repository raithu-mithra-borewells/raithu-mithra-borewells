import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  UserCheck,
  Wrench,
} from "lucide-react";
import {
  BUSINESS,
  CONFIRMED_SERVICE_AREAS,
  CONFIRMED_SERVICES,
  DRILLING_PROCESS_STEPS,
  FAQS,
  MACHINERY_SHOWCASE,
  WHY_CHOOSE_US,
} from "@/lib/business-data";
import { buildMetadata, getFaqSchema } from "@/lib/seo";
import { ServiceCard } from "@/components/ServiceCard";
import { IllustrativeBadge } from "@/components/IllustrativeBadge";
import { OwnerProfileCard } from "@/components/OwnerProfileCard";
import { QuickNeedCards } from "@/components/QuickNeedCards";
import { ProjectGalleryClient } from "@/components/ProjectGalleryClient";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title:
    "Raithu Mithra Borewells | Borewell Drilling Services in Warangal & Tarigoppula",
  description:
    "Reliable borewell drilling services in Warangal, Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial. Agricultural, residential, deep, DTH, and compressor borewell drilling by Ch. Sudhaker. Call 9949342474.",
  path: "/",
  keywords: [
    "Borewell Drilling Near Me",
    "DTH Borewell Drilling",
    "Deep Borewell Drilling",
    "Compressor Borewell Drilling",
    "Borewell Machine Service",
  ],
});

export default function HomePage() {
  const faqSchema = getFaqSchema(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-rig.jpg"
            alt="Illustrative truck-mounted hydraulic borewell drilling machine in Warangal farmland"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/90 to-navy/65" />
        </div>

        <div className="container-page relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-100 backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>
                  {BUSINESS.name} ({BUSINESS.teluguName}) • Tarigoppula,
                  Warangal
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                {BUSINESS.heroHeading}
              </h1>

              <p className="font-telugu text-lg sm:text-xl font-bold text-accent leading-relaxed">
                {BUSINESS.heroTeluguHeading}
              </p>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                {BUSINESS.heroIntro}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-6 py-4 text-base font-extrabold text-white shadow-lg hover:bg-accent-hover transition-colors"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call Now: {BUSINESS.phone}</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-forest px-6 py-4 text-base font-extrabold text-white shadow-lg hover:bg-forest-dark transition-colors"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-4 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <span>View Project Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 text-sm">
                <div className="flex items-center gap-2.5 text-slate-200">
                  <UserCheck className="h-5 w-5 text-accent shrink-0" />
                  <span>Contact: {BUSINESS.contactPerson}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Truck className="h-5 w-5 text-accent shrink-0" />
                  <span>Truck-Mounted DTH Rigs</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                  <span>Agri & Residential Sites</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-navy shadow-2xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/hero-rig.jpg"
                    alt="Illustrative truck-mounted borewell drilling rig in Telangana"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                  <IllustrativeBadge className="absolute left-3 top-3" />
                </div>
                <div className="bg-navy-dark/95 p-5 border-t border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Direct Rig Booking • Tarigoppula
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {BUSINESS.name} — {BUSINESS.contactPerson}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. QUICK NEED SELECTOR CARDS */}
      <QuickNeedCards />

      {/* 2. ABOUT RAITHU MITHRA BOREWELLS */}
      <section className="section-padding bg-white">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <OwnerProfileCard />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-forest-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest">
              About Raithu Mithra Borewells
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
              Dedicated Borewell Drilling Contractors in Tarigoppula & Warangal
            </h2>
            <p className="font-telugu text-base font-semibold text-borewell">
              {BUSINESS.teluguName} — రైతుల మరియు గృహ అవసరాలకు నమ్మకమైన సేవ
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Led by <strong>{BUSINESS.contactPerson}</strong> from{" "}
              <strong>{BUSINESS.address}</strong>, Raithu Mithra Borewells is
              committed to dependable agricultural and residential borewell
              drilling across Warangal and adjoining mandals.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Whether you need a high-yield farm borewell for crop irrigation or
              a carefully positioned residential borewell on a house plot, our
              truck-mounted DTH and compressor rigs are operated with care,
              discipline, and straightforward communication.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Agricultural & Residential Borewells",
                "DTH & High-Pressure Compressor Rigs",
                "Direct Owner Coordination (9949342474)",
                "5 Confirmed Service Mandals & Towns",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-semibold text-navy"
                >
                  <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-borewell transition-colors"
              >
                <span>Learn About Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/borewell-drilling"
                className="inline-flex items-center gap-2 rounded-xl border border-industrial-border bg-industrial-bg px-5 py-3 text-sm font-bold text-navy hover:border-borewell transition-colors"
              >
                <span>Explore Drilling Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES (All 8 Confirmed Services) */}
      <section className="section-padding bg-industrial-bg border-y border-industrial-border">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-borewell-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-borewell">
                Our Services
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                Complete Borewell Drilling & Machine Services
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Trusted borewell drilling contractor services tailored for
                Telangana soil profiles, hard granite strata, farms, and homes.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-borewell hover:text-navy transition-colors shrink-0"
            >
              <span>View Full Services Details</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CONFIRMED_SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOREWELL DRILLING MACHINERY SECTION */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-accent-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-hover">
                Borewell Drilling Machinery
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                Heavy-Duty Rigs, Hydraulic Equipment & Compressors
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Our truck-mounted drilling rigs, high-capacity compressors,
                steel drill rods, and casing assemblies are built for demanding
                field conditions.
              </p>
            </div>
            <Link
              href="/borewell-machine"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-borewell transition-colors shrink-0"
            >
              <Wrench className="h-4 w-4" />
              <span>Explore Borewell Machines</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {MACHINERY_SHOWCASE.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-industrial-border bg-industrial-bg/40 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-200">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <IllustrativeBadge className="absolute left-3 top-3" />
                  <span className="absolute bottom-3 left-3 rounded-md bg-navy/90 px-2.5 py-1 text-xs font-bold text-white">
                    {item.specsLabel}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                  <p className="text-xs font-semibold text-borewell mt-0.5">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + 6. OUR DRILLING PROCESS */}
      <section className="section-padding bg-navy text-white">
        <div className="container-page space-y-16">
          <div>
            <div className="max-w-2xl mb-10">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                Why Choose Raithu Mithra Borewells
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Built on Local Trust & Industrial Execution
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-7 w-7 text-accent mb-4" />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/15 pt-14">
            <div className="max-w-2xl mb-10">
              <span className="inline-block rounded-full bg-forest/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                Our Drilling Process
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Step-by-Step Borewell Execution
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DRILLING_PROCESS_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="relative rounded-2xl border border-white/15 bg-navy-dark/70 p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-sm font-extrabold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROJECT GALLERY */}
      <section className="section-padding bg-industrial-bg border-b border-industrial-border">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-borewell-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-borewell">
                Project Gallery
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                Borewell Drilling Machinery & Site Gallery
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Filter across borewell drilling applications, agricultural and
                residential setups, and rig equipment views.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-borewell transition-colors shrink-0"
            >
              <span>Open Full Projects Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ProjectGalleryClient />
        </div>
      </section>

      {/* 8. CONFIRMED SERVICE AREAS */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-forest-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                Service Areas
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                Confirmed Locations We Serve Around Warangal
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Dispatched from Near Main Road, Tarigoppula (506224) across our
                confirmed Telangana service areas.
              </p>
            </div>
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-borewell hover:text-navy transition-colors shrink-0"
            >
              <span>Explore All Service Areas</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CONFIRMED_SERVICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas#${area.slug}`}
                className="group rounded-2xl border border-industrial-border bg-industrial-bg/50 p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-borewell hover:bg-white hover:shadow-card"
              >
                <div className="flex items-center justify-between gap-2">
                  <MapPin className="h-5 w-5 text-accent shrink-0" />
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-borewell transition-colors" />
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-navy group-hover:text-borewell">
                  {area.name}
                </h3>
                <p className="font-telugu text-sm font-bold text-forest">
                  {area.teluguName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {area.seoKeyword}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="section-padding bg-industrial-bg border-y border-industrial-border">
        <div className="container-page max-w-4xl">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-borewell-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-borewell">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
              Common Questions About Borewell Drilling
            </h2>
          </div>

          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* 10. CONTACT & ENQUIRY SECTION */}
      <section className="section-padding bg-white">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block rounded-full bg-accent-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-hover">
              Contact & Booking
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Speak Directly with {BUSINESS.contactPerson}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Planning a new agricultural or residential borewell in
              Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, or Cherial? Call
              directly or submit your site details.
            </p>

            <div className="rounded-2xl border border-industrial-border bg-industrial-bg/60 p-6 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Business Name
                </p>
                <p className="text-base font-extrabold text-navy">
                  {BUSINESS.name} ({BUSINESS.teluguName})
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Contact Person
                </p>
                <p className="text-base font-bold text-navy">
                  {BUSINESS.contactPerson}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone & WhatsApp
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="text-lg font-extrabold text-borewell hover:underline"
                >
                  {BUSINESS.phone}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Address
                </p>
                <p className="text-sm leading-relaxed text-slate-700">
                  {BUSINESS.address}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
