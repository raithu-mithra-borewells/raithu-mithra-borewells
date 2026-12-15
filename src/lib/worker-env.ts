import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface D1PreparedStatementLike {
  bind: (...values: unknown[]) => {
    run: () => Promise<{ success?: boolean }>;
  };
}

export interface D1DatabaseLike {
  prepare: (query: string) => D1PreparedStatementLike;
}

export interface WorkerEnvLike {
  ENQUIRY_DB?: D1DatabaseLike;
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
  ENQUIRY_WEBHOOK_URL?: string;
  ENQUIRY_WEBHOOK_SECRET?: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_HOSTNAMES?: string;
  CAPTCHA_SIGNING_SECRET?: string;
  NEXT_PUBLIC_TURNSTILE_SITE_KEY?: string;
}

export function getWorkerEnv(): WorkerEnvLike {
  try {
    const context = getCloudflareContext();
    return (context?.env ?? {}) as WorkerEnvLike;
  } catch {
    return {};
  }
}

export function readEnvString(
  cfEnv: WorkerEnvLike,
  key: keyof WorkerEnvLike
): string {
  const cfVal = cfEnv[key];
  if (typeof cfVal === "string" && cfVal.trim().length > 0) {
    return cfVal.trim();
  }
  const procVal = process.env[key as string];
  return typeof procVal === "string" ? procVal.trim() : "";
}

export function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

interface NotificationOptions {
  cfEnv: WorkerEnvLike;
  referenceId: string;
  subject: string;
  textBody: string;
  webhookPayload: Record<string, unknown>;
}

export async function dispatchExternalNotifications({
  cfEnv,
  referenceId,
  subject,
  textBody,
  webhookPayload,
}: NotificationOptions): Promise<{ delivered: boolean; failures: string[] }> {
  const resendApiKey = readEnvString(cfEnv, "RESEND_API_KEY");
  const toEmail = readEnvString(cfEnv, "ENQUIRY_TO_EMAIL");
  const fromEmail =
    readEnvString(cfEnv, "ENQUIRY_FROM_EMAIL") ||
    "enquiries@raithumithraborewells.in";
  const webhookUrl = readEnvString(cfEnv, "ENQUIRY_WEBHOOK_URL");
  const webhookSecret = readEnvString(cfEnv, "ENQUIRY_WEBHOOK_SECRET");

  let delivered = false;
  const failures: string[] = [];

  if (resendApiKey && toEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject,
          text: textBody,
        }),
      });
      if (!resendRes.ok) {
        failures.push("email");
        console.error(
          JSON.stringify({
            event: "resend_delivery_error",
            referenceId,
            status: resendRes.status,
          })
        );
      } else {
        delivered = true;
      }
    } catch (error) {
      failures.push("email");
      console.error(
        JSON.stringify({
          event: "resend_delivery_exception",
          referenceId,
          error: error instanceof Error ? error.message : String(error),
        })
      );
    }
  }

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers["x-webhook-secret"] = webhookSecret;
      }
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify(webhookPayload),
      });
      if (!webhookRes.ok) {
        failures.push("webhook");
        console.error(
          JSON.stringify({
            event: "webhook_delivery_error",
            referenceId,
            status: webhookRes.status,
          })
        );
      } else {
        delivered = true;
      }
    } catch (error) {
      failures.push("webhook");
      console.error(
        JSON.stringify({
          event: "webhook_delivery_exception",
          referenceId,
          error: error instanceof Error ? error.message : String(error),
        })
      );
    }
  }

  return { delivered, failures };
}
