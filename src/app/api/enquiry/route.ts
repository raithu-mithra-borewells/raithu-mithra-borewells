import { NextResponse } from "next/server";
import { BUSINESS } from "@/lib/business-data";
import { verifyCaptchaSubmission } from "@/lib/captcha";
import {
  cleanString,
  dispatchExternalNotifications,
  getWorkerEnv,
  readEnvString,
} from "@/lib/worker-env";

export const dynamic = "force-dynamic";

interface EnquiryPayload {
  customerName?: unknown;
  phone?: unknown;
  location?: unknown;
  service?: unknown;
  message?: unknown;
  consentAccepted?: unknown;
  marketingConsent?: unknown;
  companyWebsite?: unknown;
  turnstileToken?: unknown;
  challengeToken?: unknown;
  challengeAnswer?: unknown;
}

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot anti-bot field
  if (cleanString(body.companyWebsite, 200).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Automated submission rejected." },
      { status: 400 }
    );
  }

  const customerName = cleanString(body.customerName, 120);
  const rawPhone = cleanString(body.phone, 30);
  const phoneDigits = rawPhone.replace(/\D/g, "");
  const location = cleanString(body.location, 120);
  const service = cleanString(body.service, 140);
  const message = cleanString(body.message, 1500);
  const consentAccepted = body.consentAccepted === true;
  const marketingConsent = body.marketingConsent === true;

  if (customerName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please provide your full name." },
      { status: 400 }
    );
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid 10-digit phone number." },
      { status: 400 }
    );
  }

  if (location.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please provide your village or town location." },
      { status: 400 }
    );
  }

  if (service.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please select the required borewell service." },
      { status: 400 }
    );
  }

  if (!consentAccepted) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please accept the Privacy Policy and Terms & Conditions consent checkbox.",
      },
      { status: 400 }
    );
  }

  const cfEnv = getWorkerEnv();
  const captchaCheck = await verifyCaptchaSubmission({
    cfEnv,
    request,
    expectedAction: "contact_enquiry",
    turnstileToken: cleanString(body.turnstileToken, 2048),
    challengeToken: cleanString(body.challengeToken, 512),
    challengeAnswer: cleanString(body.challengeAnswer, 20),
  });

  if (!captchaCheck.ok) {
    return NextResponse.json(
      { ok: false, error: captchaCheck.error || "CAPTCHA verification failed." },
      { status: 403 }
    );
  }

  const referenceId = `RMB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const userAgent = cleanString(request.headers.get("user-agent") ?? "", 250);

  let delivered = false;
  const failures: string[] = [];

  if (cfEnv.ENQUIRY_DB) {
    try {
      await cfEnv.ENQUIRY_DB.prepare(
        "INSERT INTO enquiries (id, customer_name, phone, location, service, message, consent_accepted, marketing_consent, user_agent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
        .bind(
          referenceId,
          customerName,
          phoneDigits,
          location,
          service,
          message,
          1,
          marketingConsent ? 1 : 0,
          userAgent,
          submittedAt
        )
        .run();
      delivered = true;
    } catch (error) {
      failures.push("database");
      console.error(
        JSON.stringify({
          event: "enquiry_d1_error",
          referenceId,
          error: error instanceof Error ? error.message : String(error),
        })
      );
    }
  }

  const notificationResult = await dispatchExternalNotifications({
    cfEnv,
    referenceId,
    subject: `New Borewell Enquiry (${referenceId}) — ${service} in ${location}`,
    textBody: [
      `Reference: ${referenceId}`,
      `Business: ${BUSINESS.name}`,
      `Customer Name: ${customerName}`,
      `Phone: ${phoneDigits}`,
      `Location: ${location}`,
      `Required Service: ${service}`,
      `Message: ${message || "N/A"}`,
      `Service Consent Accepted: Yes`,
      `Optional Marketing Consent: ${marketingConsent ? "Yes" : "No"}`,
      `Submitted At: ${submittedAt}`,
    ].join("\n"),
    webhookPayload: {
      type: "enquiry",
      referenceId,
      business: BUSINESS.name,
      customerName,
      phone: phoneDigits,
      location,
      service,
      message,
      consentAccepted: true,
      marketingConsent,
      submittedAt,
    },
  });

  if (notificationResult.delivered) delivered = true;
  failures.push(...notificationResult.failures);

  if (!delivered) {
    const resendApiKey = readEnvString(cfEnv, "RESEND_API_KEY");
    const toEmail = readEnvString(cfEnv, "ENQUIRY_TO_EMAIL");
    const webhookUrl = readEnvString(cfEnv, "ENQUIRY_WEBHOOK_URL");
    const notConfigured =
      !cfEnv.ENQUIRY_DB && !(resendApiKey && toEmail) && !webhookUrl;

    console.warn(
      JSON.stringify({
        event: "enquiry_not_delivered",
        referenceId,
        notConfigured,
        failures,
      })
    );

    return NextResponse.json(
      {
        ok: false,
        error: notConfigured
          ? `Online form delivery is not configured yet in this environment. Please call ${BUSINESS.contactPerson} directly at ${BUSINESS.phone} or message on WhatsApp so we never miss your enquiry.`
          : `We could not deliver your enquiry at the moment. Please call ${BUSINESS.contactPerson} directly at ${BUSINESS.phone} or message on WhatsApp.`,
      },
      { status: notConfigured ? 503 : 502 }
    );
  }

  console.log(
    JSON.stringify({
      event: "enquiry_submitted",
      referenceId,
      location,
      service,
    })
  );

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message: `Thank you, ${customerName}. Your enquiry (${referenceId}) has been recorded for ${BUSINESS.contactPerson} (${BUSINESS.phone}).`,
    },
    { status: 200 }
  );
}
