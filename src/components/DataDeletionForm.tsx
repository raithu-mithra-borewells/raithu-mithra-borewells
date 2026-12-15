"use client";

import { FormEvent, useCallback, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  FileSearch,
  Info,
  Loader2,
  Phone,
  RotateCcw,
  ShieldCheck,
  Send,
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
    mode: "loading",
    turnstileToken: "",
    challengeToken: "",
    challengeAnswer: "",
    isReady: false,
  });
  const [resetNonce, setResetNonce] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setReferenceId(null);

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
    if (!captcha.isReady) {
      setErrorMsg("Please complete the human verification (CAPTCHA) check.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/data-deletion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          turnstileToken: captcha.turnstileToken,
          challengeToken: captcha.challengeToken,
          challengeAnswer: captcha.challengeAnswer,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        referenceId?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            `Could not submit your request online. Please call ${BUSINESS.contactPerson} at ${BUSINESS.phone}.`
        );
        return;
      }

      setSuccessMsg(
        data.message || "Your DPDP rights request has been received."
      );
      if (data.referenceId) setReferenceId(data.referenceId);
      setForm(INITIAL_STATE);
    } catch {
      setErrorMsg(
        `Network error submitting your request. Please call ${BUSINESS.phone}.`
      );
    } finally {
      setSubmitting(false);
      setResetNonce((prev) => prev + 1);
    }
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
            Submit a verified request to receive a summary of your data (Sec.
            11), update inaccurate details (Sec. 12), withdraw consent (Sec.
            6(4)), or erase enquiry records (Sec. 12).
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
              strictly to verify your identity against prior enquiry records and
              fulfill your DPDP request. See our{" "}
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
              <p className="font-semibold">Request Not Submitted</p>
              <p className="mt-0.5">{errorMsg}</p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {BUSINESS.phone}</span>
              </a>
            </div>
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
          >
            <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">DPDP Rights Request Logged</p>
              <p className="mt-0.5">{successMsg}</p>
              {referenceId && (
                <p className="mt-1 text-xs font-mono text-emerald-700">
                  Reference ID: {referenceId}
                </p>
              )}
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
              Details / Corrections / Reference ID (Optional)
            </label>
            <textarea
              id="delDetails"
              rows={3}
              value={form.details}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, details: e.target.value }))
              }
              placeholder="Provide your RMB reference ID, corrected name/location, or consent withdrawal details..."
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
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-borewell disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Submitting Request...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Submit DPDP Rights Request</span>
              </>
            )}
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-forest" />
            <span>Unchecked by default • CAPTCHA verified</span>
          </span>
        </div>
      </form>
    </div>
  );
}
