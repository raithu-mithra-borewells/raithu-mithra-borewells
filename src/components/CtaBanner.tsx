import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
}

export function CtaBanner({
  title = "Need Reliable Borewell Drilling in Warangal & Nearby Areas?",
  subtitle = "Speak directly with Ch. Sudhaker for agricultural or residential borewell machine scheduling across Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial.",
}: CtaBannerProps) {
  return (
    <section className="bg-gradient-to-r from-navy via-navy-light to-borewell text-white py-14 sm:py-16">
      <div className="container-page flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-2xl">
          <p className="font-telugu text-sm font-semibold text-accent">
            {BUSINESS.teluguName} • {BUSINESS.shortLocation}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-3 text-base text-slate-200 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 text-base font-bold text-white shadow-lg hover:bg-accent-hover transition-colors"
          >
            <Phone className="h-5 w-5" />
            <span>Call {BUSINESS.phone}</span>
          </a>
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-xl bg-forest px-6 py-3.5 text-base font-bold text-white shadow-lg hover:bg-forest-dark transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span>WhatsApp Enquiry</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
          >
            Send Site Form
          </Link>
        </div>
      </div>
    </section>
  );
}
