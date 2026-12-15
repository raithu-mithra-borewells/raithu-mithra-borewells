"use client";

import { FormEvent, useCallback, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  FileSearch,
  Info,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { CaptchaField, CaptchaState } from "./CaptchaField";
import { OPEN_COOKIE_SETTINGS_EVENT } from "./CookieConsentManager";

interface RightsFormState {
  customerName: string;
  phone: string;
  requestType: string;
  details: string;
  consentAccepted: boolean;
  companyWebsite: string;
}

const REQUEST_OPTIONS = [
  {
    value: "Request summary of personal data & sharing (Data Access - Sec. 11)",
    label: "Data Access — Summary of my personal data & sharing (Sec. 11)",
  },
  {
    value: "Correct or update my personal details (Correction - Sec. 12)",
    label: "Data Correction — Fix or update my name, phone, or location (Sec. 12)",
  },
  {
    value: "Withdraw optional marketing consent (Consent Withdrawal - Sec. 6(4))",
    label: "Withdraw Marketing Consent — Stop promotional updates (Sec. 6(4))",
  },
  {
    value: "Withdraw all enquiry consent (Consent Withdrawal - Sec. 6(4))",
    label: "Withdraw All Enquiry Processing Consent (Sec. 6(4))",
  },
  {
    value: "Delete my enquiry records (Erasure - Sec. 12)",
    label: "Data Deletion — Erase my enquiry records (Sec. 12)",
  },
];

const INITIAL_STATE: RightsFormState = {
  customerName: "",
  phone: "",
  requestType: REQUEST_OPTIONS[0].value,
  details: "",
  consentAccepted: false,
  companyWebsite: "",
};

export function DataDeletionForm() {
  const [form, setForm] = useState<RightsFormState>(INITIAL_STATE);
  const [captcha, setCaptcha] = useState<CaptchaState>({
    isValid: false,
    answer: "",
  });
  const [resetNonce, setResetNonce] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [browserConsentResetMsg, setBrowserConsentResetMsg] = useState<
    string | null
  >(null);

  const handleCaptchaChange = useCallback((next: CaptchaState) => {
    setCaptcha(next);
  }, []);

  const handleWithdrawBrowserPreferences = () => {
    try {
      localStorage.removeItem("rmb_cookie_preferences_v1");
    } catch {
      // Ignore storage errors
    }
    document.cookie =
      "rmb_cookie_consent=; Max-Age=0; Path=/; SameSite=Lax";
    setBrowserConsentResetMsg(
      "Browser cookie consent preferences have been cleared. Opening Cookie Consent Manager..."
    );
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setWhatsappLink(null);
    setSummaryText(null);

    if (form.companyWebsite.trim().length > 0) {
      setErrorMsg("Automated submission rejected.");
      return;
    }
    if (form.customerName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      setErrorMsg(
        "Please enter the 10-digit phone number used in your earlier enquiry."
      );
      return;
    }
    if (!form.consentAccepted) {
      setErrorMsg("Please check the authorization confirmation box.");
      return;
    }
    if (!captcha.isValid) {
      setErrorMsg("Please solve the human verification (CAPTCHA) check correctly.");
      return;
    }

    const lines = [
      `DPDP Data Rights Request — ${BUSINESS.name}`,
      ``,
      `Name: ${form.customerName.trim()}`,
      `Phone Used: ${digits}`,
      `Request Type: ${form.requestType}`,
      `Details: ${form.details.trim() || "None specified"}`,
    ];
    const compiled = lines.join("\n");
    const waUrl = `https://wa.me/91${BUSINESS.phone}?text=${encodeURIComponent(
      compiled
    )}`;

    setWhatsappLink(waUrl);
    setSummaryText(compiled);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setForm(INITIAL_STATE);
    setResetNonce((prev) => prev + 1);
  };

  return (
    <div className="space-y-6">
      {/* Instant Browser Cookie & Consent Withdrawal Box */}
      <div className="rounded-2xl border border-industrial-border bg-white p-5 sm:p-6 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-borewell" />
              <span>Instant Website Cookie &amp; Preference Withdrawal</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Withdraw or reset optional browser cookie consent stored on this
              device immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={handleWithdrawBrowserPreferences}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-borewell/30 bg-borewell-light px-4 py-2.5 text-xs sm:text-sm font-bold text-navy hover:bg-borewell hover:text-white transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Withdraw / Update Browser Consent</span>
          </button>
        </div>
        {browserConsentResetMsg && (
          <p className="mt-3 text-xs font-semibold text-forest">
            {browserConsentResetMsg}
          </p>
        )}
      </div>

      {/* DPDP Data Principal Rights Request Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-industrial-border bg-white p-6 sm:p-8 shadow-card"
      >
        <div className="mb-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-borewell-light px-3 py-1 text-xs font-bold text-navy mb-2">
            <FileSearch className="h-3.5 w-3.5 text-borewell" />
            <span>DPDP Act, 2023 — Data Principal Rights Facility</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-navy">
            Access, Correct, Withdraw Consent, or Delete Data
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Prepare your DPDP request to send directly to{" "}
            <strong>{BUSINESS.contactPerson}</strong> via WhatsApp (
            {BUSINESS.phone}) or call directly.
          </p>
        </div>

        {/* DPDP Collection Notice */}
        <div className="mb-6 rounded-xl border border-borewell/25 bg-borewell-light/50 p-4 text-xs leading-relaxed text-navy">
          <div className="flex items-start gap-2.5">
            <Info
              className="h-4 w-4 text-borewell shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-slate-700">
              <strong>Collection Notice:</strong> Details entered below are used
              on your device solely to prepare your WhatsApp or phone request to
              verify your identity and fulfill your DPDP right. See our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-borewell hover:underline"
              >
                DPDP Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="delCompanyWebsite">Leave blank</label>
          <input
            id="delCompanyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.companyWebsite}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, companyWebsite: e.target.value }))
            }
          />
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Please Check Your Request</p>
              <p className="mt-0.5">{errorMsg}</p>
            </div>
          </div>
        )}

        {whatsappLink && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950 space-y-3"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  DPDP Request Prepared for {BUSINESS.contactPerson} (
                  {BUSINESS.phone})
                </p>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Send via WhatsApp or call {BUSINESS.phone} directly for prompt
                  verification.
                </p>
              </div>
            </div>
            {summaryText && (
              <pre className="whitespace-pre-wrap rounded-lg border border-emerald-200 bg-white/80 p-3 text-xs text-slate-700 font-sans">
                {summaryText}
              </pre>
            )}
            <div className="flex flex-wrap gap-2.5">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2 text-xs font-bold text-white hover:bg-forest-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp ({BUSINESS.phone})</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-white hover:bg-accent-hover"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phone}</span>
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="delName"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="delName"
              type="text"
              required
              value={form.customerName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, customerName: e.target.value }))
              }
              placeholder="Your full name"
              className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
            />
          </div>

          <div>
            <label
              htmlFor="delPhone"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              Phone Number Used <span className="text-red-600">*</span>
            </label>
            <input
              id="delPhone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="delType"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              DPDP Right / Request Type <span className="text-red-600">*</span>
            </label>
            <select
              id="delType"
              value={form.requestType}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, requestType: e.target.value }))
              }
              className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
            >
              {REQUEST_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="delDetails"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              Details / Corrections (Optional)
            </label>
            <textarea
              id="delDetails"
              rows={3}
              value={form.details}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, details: e.target.value }))
              }
              placeholder="Include corrected name/location or approximate enquiry date..."
              className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
            />
          </div>

          <div className="sm:col-span-2">
            <CaptchaField
              action="data_deletion"
              resetNonce={resetNonce}
              onChange={handleCaptchaChange}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 rounded-xl border border-industrial-border bg-industrial-bg/40 p-3.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={form.consentAccepted}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    consentAccepted: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-borewell focus:ring-borewell"
              />
              <span>
                I confirm that I am the Data Principal (or authorized
                representative) for the phone number above and consent to{" "}
                {BUSINESS.name} verifying and fulfilling this DPDP request in
                accordance with our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-bold text-borewell hover:underline"
                >
                  DPDP Privacy Policy
                </Link>
                . <span className="text-red-600">*</span>
              </span>
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-forest-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send via WhatsApp ({BUSINESS.phone})</span>
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phone}</span>
            </a>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-forest" />
            <span>Unchecked by default • CAPTCHA verified</span>
          </span>
        </div>
      </form>
    </div>
  );
}
