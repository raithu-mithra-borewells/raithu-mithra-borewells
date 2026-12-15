"use client";

import { FormEvent, useCallback, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Lock,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  BUSINESS,
  CONFIRMED_SERVICE_AREAS,
  CONFIRMED_SERVICES,
} from "@/lib/business-data";
import { CaptchaField, CaptchaState } from "./CaptchaField";

interface FormState {
  customerName: string;
  phone: string;
  location: string;
  service: string;
  message: string;
  consentAccepted: boolean;
  marketingConsent: boolean;
  companyWebsite: string;
}

const INITIAL_STATE: FormState = {
  customerName: "",
  phone: "",
  location: CONFIRMED_SERVICE_AREAS[0].name,
  service: CONFIRMED_SERVICES[0].title,
  message: "",
  consentAccepted: false,
  marketingConsent: false,
  companyWebsite: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [captcha, setCaptcha] = useState<CaptchaState>({
    isValid: false,
    answer: "",
  });
  const [resetNonce, setResetNonce] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  const handleCaptchaChange = useCallback((next: CaptchaState) => {
    setCaptcha(next);
  }, []);

  const validate = (): string | null => {
    if (form.companyWebsite.trim().length > 0) {
      return "Automated submission rejected.";
    }
    if (form.customerName.trim().length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return "Please enter a valid 10-digit mobile number.";
    }
    if (form.location.trim().length < 2) {
      return "Please select or enter your village/town location.";
    }
    if (!form.service.trim()) {
      return "Please select the required borewell service.";
    }
    if (!form.consentAccepted) {
      return "Please check the required DPDP service consent box before continuing.";
    }
    if (!captcha.isValid) {
      return "Please solve the human verification (CAPTCHA) check correctly.";
    }
    return null;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setWhatsappLink(null);
    setSummaryText(null);

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const cleanPhone = form.phone.replace(/\D/g, "");
    const messageLines = [
      `Hello ${BUSINESS.name} (${BUSINESS.contactPerson}),`,
      `I would like to request a borewell drilling enquiry:`,
      ``,
      `Name: ${form.customerName.trim()}`,
      `Phone: ${cleanPhone}`,
      `Location: ${form.location}`,
      `Service: ${form.service}`,
      `Details: ${form.message.trim() || "Please call me to discuss site details."}`,
      `Service Consent: Accepted`,
      `Marketing Updates Opt-in: ${form.marketingConsent ? "Yes" : "No"}`,
    ];

    const compiledMessage = messageLines.join("\n");
    const waUrl = `https://wa.me/91${BUSINESS.phone}?text=${encodeURIComponent(
      compiledMessage
    )}`;

    setWhatsappLink(waUrl);
    setSummaryText(compiledMessage);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setForm(INITIAL_STATE);
    setResetNonce((prev) => prev + 1);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-industrial-border bg-white p-6 sm:p-8 shadow-card"
    >
      <div className="mb-5 flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-forest-light px-3 py-1 text-[11px] font-bold text-forest">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Direct WhatsApp &amp; Phone Enquiry • CAPTCHA Protected</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-navy">
          Request Borewell Drilling Enquiry
        </h3>
        <p className="text-sm text-slate-600">
          Fill out your details to send directly to{" "}
          <strong>{BUSINESS.contactPerson}</strong> on WhatsApp (
          <strong>{BUSINESS.phone}</strong>) or call{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-bold text-borewell hover:underline"
          >
            {BUSINESS.phone}
          </a>
          .
        </p>
      </div>

      {/* DPDP Act, 2023 Section 5 Personal Data Collection Notice */}
      <div className="mb-6 rounded-xl border border-borewell/25 bg-borewell-light/50 p-4 text-xs leading-relaxed text-navy">
        <div className="flex items-start gap-2.5">
          <Info
            className="h-4 w-4 text-borewell shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-bold">
              Personal Data Collection Notice (DPDP Act, 2023 — Section 5)
            </p>
            <p className="text-slate-700">
              <strong>Data Collected &amp; Purpose:</strong> Your name, mobile
              number, location, and borewell enquiry details are formatted on
              your device solely to send to {BUSINESS.name} via WhatsApp or
              phone call ({BUSINESS.phone}) for rig scheduling. No hidden
              server database stores this form. See our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-borewell hover:underline"
              >
                DPDP Privacy Policy
              </Link>
              .
            </p>
            <p className="text-slate-700">
              <strong>Your Rights &amp; Grievance Redressal:</strong> You can
              request access, correction, consent withdrawal, or deletion at{" "}
              <Link
                href="/data-deletion"
                className="font-semibold text-borewell hover:underline"
              >
                Privacy Rights Portal
              </Link>{" "}
              or by calling {BUSINESS.contactPerson} ({BUSINESS.phone}).
            </p>
          </div>
        </div>
      </div>

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this blank</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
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
            <p className="font-semibold">Please Check Your Details</p>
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
                WhatsApp Enquiry Prepared for {BUSINESS.contactPerson} (
                {BUSINESS.phone})
              </p>
              <p className="mt-0.5 text-xs text-emerald-800">
                If WhatsApp did not open automatically, click the button below
                to send your message, or call directly.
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
              <span>Open WhatsApp ({BUSINESS.phone})</span>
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
            htmlFor="customerName"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            value={form.customerName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, customerName: e.target.value }))
            }
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="10-digit mobile number"
            className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Location / Mandal <span className="text-red-600">*</span>
          </label>
          <select
            id="location"
            name="location"
            value={form.location}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, location: e.target.value }))
            }
            className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
          >
            {CONFIRMED_SERVICE_AREAS.map((area) => (
              <option key={area.slug} value={area.name}>
                {area.name} ({area.teluguName})
              </option>
            ))}
            <option value="Other Nearby Warangal Area">
              Other Nearby Warangal Area
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Required Service <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, service: e.target.value }))
            }
            className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
          >
            {CONFIRMED_SERVICES.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Site Details / Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Share village name, farm or residential plot details, road access notes, or preferred date..."
            className="w-full rounded-xl border border-industrial-border bg-industrial-bg/50 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-borewell focus:bg-white focus:outline-none focus:ring-2 focus:ring-borewell/20"
          />
        </div>

        {/* CAPTCHA */}
        <div className="sm:col-span-2">
          <CaptchaField
            action="contact_enquiry"
            resetNonce={resetNonce}
            onChange={handleCaptchaChange}
          />
        </div>

        {/* Unchecked-by-Default Required Service Consent + Separate Optional Marketing Consent */}
        <div className="sm:col-span-2 space-y-3">
          <label className="flex items-start gap-3 rounded-xl border border-industrial-border bg-industrial-bg/40 p-3.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
            <input
              id="consentAccepted"
              name="consentAccepted"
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
              <strong>Required Service Consent:</strong> I have read the{" "}
              <Link
                href="/privacy-policy"
                className="font-bold text-borewell hover:underline"
              >
                DPDP Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms-and-conditions"
                className="font-bold text-borewell hover:underline"
              >
                Terms &amp; Conditions
              </Link>
              , and I consent to {BUSINESS.name} using my details to contact me
              by phone or WhatsApp ({BUSINESS.phone}) regarding this request.{" "}
              <span className="text-red-600">*</span>
            </span>
          </label>

          <label className="flex items-start gap-3 rounded-xl border border-industrial-border bg-white p-3.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
            <input
              id="marketingConsent"
              name="marketingConsent"
              type="checkbox"
              checked={form.marketingConsent}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  marketingConsent: e.target.checked,
                }))
              }
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-borewell focus:ring-borewell"
            />
            <span>
              <strong>Optional Marketing Updates:</strong> I optionally consent
              to receiving seasonal borewell service updates or announcements via
              phone or WhatsApp. (Optional — you can submit your enquiry without
              checking this box and may withdraw consent anytime.)
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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

        <p className="text-xs text-slate-500">
          DPDP Rights:{" "}
          <Link
            href="/data-deletion"
            className="font-semibold text-borewell hover:underline"
          >
            Access / Delete Data
          </Link>
        </p>
      </div>
    </form>
  );
}
