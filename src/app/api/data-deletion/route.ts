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

interface DeletionPayload {
  customerName?: unknown;
  phone?: unknown;
  requestType?: unknown;
  details?: unknown;
  consentAccepted?: unknown;
  companyWebsite?: unknown;
  turnstileToken?: unknown;
  challengeToken?: unknown;
  challengeAnswer?: unknown;
}

export async function POST(request: Request) {
  let body: DeletionPayload;
  try {
    body = (await request.json()) as DeletionPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (cleanString(body.companyWebsite, 200).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Automated submission rejected." },
      { status: 400 }
    );
  }

  const customerName = cleanString(body.customerName, 120);
  const rawPhone = cleanString(body.phone, 30);
  const phoneDigits = rawPhone.replace(/\D/g, "");
  const requestType = cleanString(body.requestType, 100);
  const details = cleanString(body.details, 1500);
  const consentAccepted = body.consentAccepted === true;

  if (customerName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please enter the 10-digit phone number associated with your enquiry.",
      },
      { status: 400 }
    );
  }

  if (requestType.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please select a privacy request type." },
      { status: 400 }
    );
  }

  if (!consentAccepted) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please confirm authorization to process your data request.",
      },
      { status: 400 }
    );
  }

  const cfEnv = getWorkerEnv();
  const captchaCheck = await verifyCaptchaSubmission({
    cfEnv,
    request,
    expectedAction: "data_deletion",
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

  const referenceId = `DEL-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const userAgent = cleanString(request.headers.get("user-agent") ?? "", 250);

  let delivered = false;
  const failures: string[] = [];

  if (cfEnv.ENQUIRY_DB) {
    try {
      await cfEnv.ENQUIRY_DB.prepare(
        "INSERT INTO deletion_requests (id, customer_name, phone, request_type, details, consent_accepted, user_agent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
      )
        .bind(
          referenceId,
          customerName,
          phoneDigits,
          requestType,
          details,
          1,
          userAgent,
          submittedAt
        )
        .run();
      delivered = true;
    } catch (error) {
      failures.push("database");
      console.error(
        JSON.stringify({
          event: "deletion_d1_error",
          referenceId,
          error: error instanceof Error ? error.message : String(error),
        })
      );
    }
  }

  const notificationResult = await dispatchExternalNotifications({
    cfEnv,
    referenceId,
    subject: `Data Deletion Request (${referenceId}) — ${requestType}`,
    textBody: [
      `Reference: ${referenceId}`,
      `Business: ${BUSINESS.name}`,
      `Customer Name: ${customerName}`,
      `Phone: ${phoneDigits}`,
      `Request Type: ${requestType}`,
      `Details: ${details || "N/A"}`,
      `Submitted At: ${submittedAt}`,
    ].join("\n"),
    webhookPayload: {
      type: "data_deletion",
      referenceId,
      business: BUSINESS.name,
      customerName,
      phone: phoneDigits,
      requestType,
      details,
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

    return NextResponse.json(
      {
        ok: false,
        error: notConfigured
          ? `Online privacy request delivery is not configured yet in this environment. Please call ${BUSINESS.contactPerson} directly at ${BUSINESS.phone} to request deletion or update of your enquiry records.`
          : `Unable to submit your privacy request right now. Please call ${BUSINESS.contactPerson} directly at ${BUSINESS.phone}.`,
      },
      { status: notConfigured ? 503 : 502 }
    );
  }

  console.log(
    JSON.stringify({
      event: "data_deletion_submitted",
      referenceId,
      requestType,
    })
  );

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message: `Your privacy request (${referenceId}) has been logged. ${BUSINESS.contactPerson} will verify your phone number and complete the request.`,
    },
    { status: 200 }
  );
}
