import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-industrial-border bg-white/95 p-2.5 backdrop-blur-md shadow-[0_-4px_20px_rgba(7,59,102,0.1)] lg:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-bold text-white shadow-sm active:scale-[0.99]"
        >
          <Phone className="h-4 w-4" />
          <span>Call {BUSINESS.phone}</span>
        </a>
        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-3 text-sm font-bold text-white shadow-sm active:scale-[0.99]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
