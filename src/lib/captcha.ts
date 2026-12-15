import { readEnvString, WorkerEnvLike } from "./worker-env";

const CHALLENGE_TTL_MS = 15 * 60 * 1000;

let fallbackRuntimeKey: string | null = null;

function getFallbackSigningSecret(cfEnv: WorkerEnvLike): string {
  const configured = readEnvString(cfEnv, "CAPTCHA_SIGNING_SECRET");
  if (configured) return configured;

  if (!fallbackRuntimeKey) {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    fallbackRuntimeKey = Array.from(bytes, (b) =>
      b.toString(16).padStart(2, "0")
    ).join("");
  }
  return fallbackRuntimeKey;
}

function secureRandomInt(minInclusive: number, maxInclusive: number): number {
  const span = maxInclusive - minInclusive + 1;
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return minInclusive + (buf[0] % span);
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function signHmac(secret: string, data: string): Promise<Uint8Array> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return new Uint8Array(sig);
}

export async function createMathChallenge(
  cfEnv: WorkerEnvLike,
  action: string
): Promise<{ question: string; challengeToken: string }> {
  const a = secureRandomInt(2, 14);
  const b = secureRandomInt(1, 9);
  const answer = a + b;
  const expiresAt = Date.now() + CHALLENGE_TTL_MS;
  const nonceBytes = new Uint8Array(8);
  crypto.getRandomValues(nonceBytes);
  const nonce = toBase64Url(nonceBytes);

  const payload = JSON.stringify({ action, answer, expiresAt, nonce });
  const payloadB64 = toBase64Url(new TextEncoder().encode(payload));
  const sig = await signHmac(getFallbackSigningSecret(cfEnv), payloadB64);
  const sigB64 = toBase64Url(sig);

  return {
    question: `Security check: What is ${a} + ${b}?`,
    challengeToken: `${payloadB64}.${sigB64}`,
  };
}

interface VerifyCaptchaArgs {
  cfEnv: WorkerEnvLike;
  request: Request;
  expectedAction: string;
  turnstileToken?: string;
  challengeToken?: string;
  challengeAnswer?: string;
}

export async function verifyCaptchaSubmission({
  cfEnv,
  request,
  expectedAction,
  turnstileToken = "",
  challengeToken = "",
  challengeAnswer = "",
}: VerifyCaptchaArgs): Promise<{ ok: boolean; error?: string }> {
  const turnstileSecret =
    readEnvString(cfEnv, "TURNSTILE_SECRET") ||
    readEnvString(cfEnv, "TURNSTILE_SECRET_KEY");

  // 1. Cloudflare Turnstile verification when secret is configured
  if (turnstileSecret) {
    if (!turnstileToken || turnstileToken.length > 2048) {
      return {
        ok: false,
        error: "Please complete the CAPTCHA verification before submitting.",
      };
    }

    const expectedHostnames = new Set(
      readEnvString(cfEnv, "TURNSTILE_HOSTNAMES")
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean)
    );

    const remoteip =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      undefined;

    try {
      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: AbortSignal.timeout(10_000),
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: turnstileToken,
            ...(remoteip ? { remoteip } : {}),
          }),
        }
      );

      if (!verifyRes.ok) {
        return {
          ok: false,
          error: "CAPTCHA verification service could not confirm your request.",
        };
      }

      const result = (await verifyRes.json()) as {
        success?: boolean;
        action?: string;
        hostname?: string;
      };

      const hostnameValid =
        expectedHostnames.size === 0 ||
        (typeof result.hostname === "string" &&
          expectedHostnames.has(result.hostname));

      if (
        result.success !== true ||
        (result.action && result.action !== expectedAction) ||
        !hostnameValid
      ) {
        return {
          ok: false,
          error: "CAPTCHA verification failed. Please retry and submit again.",
        };
      }

      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "Unable to verify CAPTCHA right now. Please try again.",
      };
    }
  }

  // 2. Cryptographically signed fallback verification challenge
  if (!challengeToken || !challengeAnswer.trim()) {
    return {
      ok: false,
      error: "Please answer the security verification question.",
    };
  }

  const parts = challengeToken.split(".");
  if (parts.length !== 2) {
    return { ok: false, error: "Invalid security verification token." };
  }

  const [payloadB64, sigB64] = parts;
  const providedSig = fromBase64Url(sigB64);
  if (!providedSig) {
    return { ok: false, error: "Invalid security verification signature." };
  }

  const expectedSig = await signHmac(
    getFallbackSigningSecret(cfEnv),
    payloadB64
  );
  if (!constantTimeEqual(providedSig, expectedSig)) {
    return {
      ok: false,
      error: "Security verification expired or invalid. Please refresh and try again.",
    };
  }

  const payloadBytes = fromBase64Url(payloadB64);
  if (!payloadBytes) {
    return { ok: false, error: "Malformed security challenge." };
  }

  try {
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as {
      action?: string;
      answer?: number;
      expiresAt?: number;
    };

    if (
      parsed.action !== expectedAction ||
      typeof parsed.expiresAt !== "number" ||
      Date.now() > parsed.expiresAt
    ) {
      return {
        ok: false,
        error: "Security verification expired. Please refresh the question.",
      };
    }

    const numericAnswer = Number(challengeAnswer.trim());
    if (!Number.isInteger(numericAnswer) || numericAnswer !== parsed.answer) {
      return {
        ok: false,
        error: "Incorrect security answer. Please check the number and try again.",
      };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Invalid security verification payload." };
  }
}
