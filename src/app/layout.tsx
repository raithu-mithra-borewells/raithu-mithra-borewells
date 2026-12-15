import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { CookieConsentManager } from "@/components/CookieConsentManager";
import { BUSINESS } from "@/lib/business-data";
import { getLocalBusinessSchema, getSiteUrl } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#073B66",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BUSINESS.name} (${BUSINESS.teluguName}) | Borewell Drilling in Warangal & Tarigoppula`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Raithu Mithra Borewells in Tarigoppula, Warangal, Telangana provides reliable agricultural, residential, deep, DTH, and compressor borewell drilling across Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial. Call 9949342474.",
  icons: {
    icon: "/images/logo.svg",
    apple: "/images/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = getLocalBusinessSchema();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans antialiased bg-white text-industrial-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsentManager />
        <MobileStickyBar />
      </body>
    </html>
  );
}
