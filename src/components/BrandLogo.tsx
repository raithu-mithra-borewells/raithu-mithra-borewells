import Link from "next/link";
import { BUSINESS } from "@/lib/business-data";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTelugu?: boolean;
}

export function BrandLogo({
  variant = "dark",
  showTelugu = true,
}: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-navy";
  const subtitleColor =
    variant === "light" ? "text-borewell-light/90" : "text-forest";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-borewell rounded-lg"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy shadow-sm ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          viewBox="0 0 64 64"
          className="h-9 w-9"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 49C18 44 26 42 32 42C38 42 46 44 54 49V54H10V49Z"
            fill="#16713C"
          />
          <rect x="29" y="10" width="6" height="32" rx="2" fill="#FFFFFF" />
          <path
            d="M24 18L32 10L40 18"
            stroke="#F28C28"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 25H37M27 31H37M27 37H37"
            stroke="#087CC1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M32 42L35.5 49H28.5L32 42Z" fill="#F28C28" />
          <path
            d="M18 35C20.5 31.5 23.5 29.5 26 29.5"
            stroke="#087CC1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M46 35C43.5 31.5 40.5 29.5 38 29.5"
            stroke="#087CC1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-tight ${titleColor}`}
        >
          {BUSINESS.name}
        </span>
        {showTelugu && (
          <span
            className={`font-telugu text-xs sm:text-[13px] font-semibold ${subtitleColor}`}
          >
            {BUSINESS.teluguName}
          </span>
        )}
      </span>
    </Link>
  );
}
