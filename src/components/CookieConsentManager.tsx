"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "rmb_cookie_preferences_v1";
const COOKIE_NAME = "rmb_cookie_consent";
export const OPEN_COOKIE_SETTINGS_EVENT = "rmb:open-cookie-settings";

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

function persistConsent(prefs: CookiePreferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }

  const maxAge = 180 * 24 * 60 * 60; // 180 days
  const secureFlag =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
    prefs.analytics ? "essential+analytics" : "essential"
  )}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secureFlag}`;
}

export function CookieConsentManager() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setBannerVisible(true);
      } else {
        const parsed = JSON.parse(saved) as Partial<CookiePreferences>;
        setAnalyticsEnabled(Boolean(parsed.analytics));
      }
    } catch {
      setBannerVisible(true);
    }

    const handleOpenSettings = () => {
      setModalOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(
        OPEN_COOKIE_SETTINGS_EVENT,
        handleOpenSettings
      );
    };
  }, []);

  const savePreferences = (analytics: boolean) => {
    const prefs: CookiePreferences = {
      essential: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    setAnalyticsEnabled(analytics);
    persistConsent(prefs);
    setBannerVisible(false);
    setModalOpen(false);
  };

  return (
    <>
      {bannerVisible && !modalOpen && (
        <aside
          role="region"
          aria-label="Cookie Consent Manager"
          className="fixed bottom-16 lg:bottom-5 left-4 right-4 lg:left-auto lg:right-6 z-50 max-w-xl rounded-2xl border border-industrial-border bg-white p-5 shadow-2xl"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-borewell-light text-navy">
              <Cookie className="h-5 w-5 text-borewell" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h2 className="text-sm font-extrabold text-navy">
                Cookie &amp; Privacy Preferences
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                We use strictly necessary storage for security verification and
                remembering your consent settings. Read our{" "}
                <Link
                  href="/cookie-policy"
                  className="font-semibold text-borewell hover:underline"
                >
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-borewell hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => savePreferences(true)}
                  className="rounded-lg bg-navy px-3.5 py-2 text-xs font-bold text-white hover:bg-borewell transition-colors"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences(false)}
                  className="rounded-lg border border-industrial-border bg-industrial-bg px-3.5 py-2 text-xs font-bold text-navy hover:border-borewell transition-colors"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-600 hover:text-navy"
                >
                  <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Manage Preferences</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Consent Preferences"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/75 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-industrial-border bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-industrial-border pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="h-5 w-5 text-forest"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-extrabold text-navy">
                  Cookie Consent Manager
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-industrial-bg hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="rounded-xl border border-industrial-border bg-industrial-bg/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-navy">
                    Strictly Necessary &amp; Security
                  </span>
                  <span className="rounded-full bg-forest-light px-2.5 py-0.5 text-xs font-bold text-forest">
                    Always Active
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Required for CAPTCHA spam protection, secure form handling,
                  and saving your cookie consent decision.
                </p>
              </div>

              <label className="flex items-start justify-between gap-4 rounded-xl border border-industrial-border p-4 cursor-pointer hover:border-borewell">
                <div>
                  <span className="block font-bold text-navy">
                    Optional Performance Diagnostics
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                    Allows optional privacy-safe performance measurements if
                    enabled in the future. Currently off by default.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-borewell focus:ring-borewell"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-industrial-border pt-4">
              <Link
                href="/cookie-policy"
                onClick={() => setModalOpen(false)}
                className="text-xs font-semibold text-borewell hover:underline"
              >
                Read Cookie Policy
              </Link>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => savePreferences(false)}
                  className="rounded-lg border border-industrial-border px-3.5 py-2 text-xs font-bold text-navy hover:bg-industrial-bg"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences(analyticsEnabled)}
                  className="rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-borewell"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
