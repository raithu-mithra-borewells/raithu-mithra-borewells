import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  Wrench,
} from "lucide-react";
import { BUSINESS, MACHINERY_SHOWCASE } from "@/lib/business-data";
import { buildMetadata, getServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IllustrativeBadge } from "@/components/IllustrativeBadge";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title: "Borewell Drilling Machine & Rig Fleet",
  description:
    "Explore truck-mounted borewell drilling rigs, hydraulic drilling equipment, air compressors, steel drill rods, and casing assemblies used for Borewell Machine Service in Warangal.",
  path: "/borewell-machine",
  keywords: [
    "Borewell Machine Service",
    "Truck Mounted Borewell Rig",
    "Hydraulic Borewell Drilling Machine",
    "Compressor Borewell Machine",
  ],
});

export default function BorewellMachinePage() {
  const serviceSchema = getServiceSchema(
    "Borewell Machine Service",
    "Truck-mounted hydraulic DTH borewell drilling machines and high-capacity air compressor units serving Warangal and nearby areas.",
    "/borewell-machine"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="container-page space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "Borewell Machine", path: "/borewell-machine" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Borewell Drilling Machinery & Equipment
          </h1>
          <p className="font-telugu text-lg font-semibold text-accent">
            రైతు మిత్ర బోరువెల్స్ — డ్రిల్లింగ్ మెషిన్ మరియు కంప్రెసర్ విభాగం
          </p>
          <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Built for agricultural fields and residential plots across
            Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial, our
            truck-mounted rigs combine hydraulic mast stability with heavy-duty
            DTH compressor power.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Book Borewell Machine: {BUSINESS.phone}</span>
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

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mb-10 flex items-start gap-3 rounded-xl border border-borewell/25 bg-borewell-light/60 p-4 text-sm text-navy">
            <Info className="h-5 w-5 text-borewell shrink-0 mt-0.5" />
            <p>
              <strong>Machinery Visual Notice:</strong> Photographs shown on
              this page are clearly marked illustrative equipment visuals for
              layout demonstration. Verified photographs of Raithu Mithra
              Borewells’ actual trucks and rigs can be inserted as soon as
              supplied.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {MACHINERY_SHOWCASE.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-industrial-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <IllustrativeBadge className="absolute left-3 top-3" />
                  <span className="absolute bottom-3 left-3 rounded-md bg-navy px-2.5 py-1 text-xs font-bold text-white">
                    {item.specsLabel}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-extrabold text-navy">
                    {item.title}
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-wide text-borewell mt-1">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-industrial-bg border-t border-industrial-border">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-navy/10 px-3.5 py-1 text-xs font-bold uppercase text-navy">
              <Wrench className="h-3.5 w-3.5 text-borewell" />
              <span>Site Readiness Checklist</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Preparing Your Site for Borewell Machine Arrival
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Before our truck-mounted drilling machine departs from
              Tarigoppula, our team coordinates with you on site approach and
              clearance so drilling can begin promptly on arrival.
            </p>
            <ul className="space-y-3 text-sm sm:text-base font-medium text-navy">
              {[
                "Confirm approach road width and turning clearance for a heavy drilling truck.",
                "Ensure overhead power lines are clear of the raised drilling mast zone.",
                "Mark the drilling spot clearly and keep immediate surroundings clear.",
                "Call Ch. Sudhaker at 9949342474 if the plot has narrow lane access.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-borewell transition-colors"
              >
                <span>See Project & Site Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-industrial-border shadow-card">
              <Image
                src="/images/drilling-pipes.jpg"
                alt="Illustrative borewell steel drill rods and casing pipes at work site"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
              <IllustrativeBadge className="absolute left-3 top-3" />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
