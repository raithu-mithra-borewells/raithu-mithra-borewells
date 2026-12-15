"use client";

import { FormEvent, useCallback, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Lock,
  Loader2,
  MessageCircle,
  Phone,
  Send,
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

  const handleCaptchaChange = useCallback((next: CaptchaState) => {
    setCaptcha(next);
  }, []);

  const validate = (): string | null => {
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
      return "Please check the required DPDP service consent box before submitting.";
    }
    if (!captcha.isReady) {
      return "Please complete the human verification (CAPTCHA) check.";
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setReferenceId(null);

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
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
            `We could not record your enquiry right now. Please call ${BUSINESS.contactPerson} directly at ${BUSINESS.phone}.`
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          `Thank you! Your enquiry has been received. ${BUSINESS.contactPerson} will contact you shortly.`
      );
      if (data.referenceId) {
        setReferenceId(data.referenceId);
      }
      setForm(INITIAL_STATE);
    } catch {
      setErrorMsg(
        `Network error while sending your enquiry. Please call ${BUSINESS.phone} or message on WhatsApp.`
      );
    } finally {
      setSubmitting(false);
      setResetNonce((prev) => prev + 1);
    }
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
          <span>Secure Form Processing &amp; CAPTCHA Protected</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-navy">
          Request Borewell Drilling Enquiry
        </h3>
        <p className="text-sm text-slate-600">
          Share your site location and borewell requirement. For immediate rig
          scheduling, call{" "}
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
              <strong>Data Collected &amp; Purpose:</strong> {BUSINESS.name}{" "}
              collects your name, mobile number, location, and borewell enquiry
              details solely to respond to your request and coordinate rig
              scheduling. Details may be processed via configured hosting/email
              infrastructure (see our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-borewell hover:underline"
              >
                DPDP Privacy Policy
              </Link>
              ).
            </p>
            <p className="text-slate-700">
              <strong>Your Rights &amp; Grievance Redressal:</strong> You can
              access, correct, withdraw consent, or request deletion of your
              data anytime at{" "}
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
            <p className="font-semibold">Enquiry Not Submitted</p>
            <p className="mt-0.5">{errorMsg}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {BUSINESS.phone}</span>
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-1.5 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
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
            <p className="font-bold">Enquiry Submitted Successfully</p>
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
              , and I consent to {BUSINESS.name} processing my enquiry details
              to contact me by phone or WhatsApp regarding this request.{" "}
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
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-borewell disabled:opacity-60 transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Borewell Enquiry</span>
            </>
          )}
        </button>

        <p className="text-xs text-slate-500">
          Access, correct, delete data or withdraw consent:{" "}
          <Link
            href="/data-deletion"
            className="font-semibold text-borewell hover:underline"
          >
            DPDP Data Rights Portal
          </Link>
        </p>
      </div>
    </form>
  );
}
