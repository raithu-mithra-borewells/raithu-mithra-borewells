import { NextResponse } from "next/server";
import { createMathChallenge } from "@/lib/captcha";
import { cleanString, getWorkerEnv, readEnvString } from "@/lib/worker-env";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action =
    cleanString(searchParams.get("action"), 32) || "contact_enquiry";

  const cfEnv = getWorkerEnv();
  const siteKey = readEnvString(cfEnv, "NEXT_PUBLIC_TURNSTILE_SITE_KEY");
  const turnstileSecret =
    readEnvString(cfEnv, "TURNSTILE_SECRET") ||
    readEnvString(cfEnv, "TURNSTILE_SECRET_KEY");

  if (siteKey && turnstileSecret) {
    return NextResponse.json(
      { mode: "turnstile", siteKey },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const challenge = await createMathChallenge(cfEnv, action);
  return NextResponse.json(
    {
      mode: "challenge",
      question: challenge.question,
      challengeToken: challenge.challengeToken,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
