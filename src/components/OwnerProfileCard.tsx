import Image from "next/image";
import {
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function OwnerProfileCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-navy-light/30 bg-gradient-to-br from-navy-dark via-navy to-[#0A4D86] p-6 sm:p-8 text-white shadow-2xl">
      {/* Subtle Borewell Rig Background Texture */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/agri-borewell.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover opacity-20 mix-blend-luminosity"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy/85 to-navy-dark/75" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-borewell/25 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      </div>

      {/* Top Accent Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wide text-slate-100 backdrop-blur-sm">
          <UserCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Owner &amp; Direct Contact</span>
        </div>
        <span className="font-telugu text-xs sm:text-sm font-bold text-accent">
          {BUSINESS.teluguName}
        </span>
      </div>

      {/* Stylish Portrait + Identity Layout */}
      <div className="relative z-10 mt-6 flex flex-col sm:flex-row items-center sm:items-stretch gap-6">
        <div className="relative w-48 sm:w-52 shrink-0 overflow-hidden rounded-2xl border-2 border-white/25 bg-navy-dark shadow-xl ring-4 ring-borewell/30">
          <div className="relative aspect-[4/4.4] w-full">
            <Image
              src="/images/owner-sudhaker.png"
              alt={`${BUSINESS.contactPerson} — Owner of ${BUSINESS.name}`}
              fill
              sizes="(max-width: 640px) 192px, 208px"
              className="object-cover object-top"
            />
          </div>
          <div className="bg-gradient-to-r from-borewell to-navy px-3 py-2 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white">
              Direct Supervision
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {BUSINESS.name}
            </p>
            <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {BUSINESS.contactPerson}
            </h3>
            <p className="mt-1 text-sm font-semibold text-borewell-light/90">
              Proprietor &amp; Borewell Drilling Contractor
            </p>

            <div className="mt-4 space-y-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur-sm">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                <MapPin
                  className="h-4 w-4 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{BUSINESS.address}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-100">
                <ShieldCheck
                  className="h-4 w-4 text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span>Agricultural &amp; Residential Borewell Specialist</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-extrabold text-white shadow-md hover:bg-accent-hover transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS.phone}</span>
            </a>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-extrabold text-white shadow-md hover:bg-forest-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Decorative Strip */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-[11px] text-slate-300">
        <span>Serving Tarigoppula • Chinna Pendayala • Husnabad • Jangaon • Cherial</span>
      </div>
    </div>
  );
}

