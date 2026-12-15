"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface CaptchaState {
  mode: "loading" | "turnstile" | "challenge";
  turnstileToken: string;
  challengeToken: string;
  challengeAnswer: string;
  isReady: boolean;
}

interface CaptchaFieldProps {
  action: string;
  resetNonce: number;
  onChange: (state: CaptchaState) => void;
}

export function CaptchaField({
  action,
  resetNonce,
  onChange,
}: CaptchaFieldProps) {
  const [mode, setMode] = useState<"loading" | "turnstile" | "challenge">(
    "loading"
  );
  const [siteKey, setSiteKey] = useState("");
  const [question, setQuestion] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loadError, setLoadError] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);

  const fetchCaptcha = useCallback(async () => {
    setLoadError(false);
    setTurnstileToken("");
    setChallengeAnswer("");
    try {
      const res = await fetch(
        `/api/captcha?action=${encodeURIComponent(action)}`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Failed to load CAPTCHA");
      const data = (await res.json()) as {
        mode: "turnstile" | "challenge";
        siteKey?: string;
        question?: string;
        challengeToken?: string;
      };

      if (data.mode === "turnstile" && data.siteKey) {
        setSiteKey(data.siteKey);
        setMode("turnstile");
      } else {
        setQuestion(data.question || "Security check");
        setChallengeToken(data.challengeToken || "");
        setMode("challenge");
      }
    } catch {
      setLoadError(true);
      setMode("challenge");
    }
  }, [action]);

  useEffect(() => {
    void fetchCaptcha();
  }, [fetchCaptcha, resetNonce]);

  useEffect(() => {
    if (mode === "turnstile" && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetNonce, mode]);

  useEffect(() => {
    const isReady =
      mode === "turnstile"
        ? turnstileToken.length > 0
        : mode === "challenge" &&
          challengeToken.length > 0 &&
          challengeAnswer.trim().length > 0;

    onChange({
      mode,
      turnstileToken,
      challengeToken,
      challengeAnswer,
      isReady,
    });
  }, [
    mode,
    turnstileToken,
    challengeToken,
    challengeAnswer,
    onChange,
  ]);

  function renderTurnstile() {
    if (
      mode !== "turnstile" ||
      !siteKey ||
      !containerRef.current ||
      widgetIdRef.current !== null ||
      !window.turnstile
    ) {
      return;
    }
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action,
      callback: (token: string) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
    });
  }

  useEffect(() => {
    if (mode === "turnstile" && window.turnstile) {
      renderTurnstile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, siteKey]);

  return (
    <div className="rounded-xl border border-industrial-border bg-industrial-bg/70 p-4">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
          <ShieldCheck className="h-4 w-4 text-forest" aria-hidden="true" />
          <span>Human Verification (CAPTCHA)</span>
        </span>
        {mode === "challenge" && (
          <button
            type="button"
            onClick={() => void fetchCaptcha()}
            className="inline-flex items-center gap-1 text-xs font-semibold text-borewell hover:text-navy"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New Check</span>
          </button>
        )}
      </div>

      {mode === "loading" && (
        <p className="text-xs text-slate-500">
          Loading security verification...
        </p>
      )}

      {mode === "turnstile" && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={renderTurnstile}
          />
          <div ref={containerRef} className="min-h-[65px]" />
        </>
      )}

      {mode === "challenge" && (
        <div>
          {loadError ? (
            <p className="text-xs text-red-700">
              Unable to load security check. Click &quot;New Check&quot; above.
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <label
                htmlFor={`captcha-${action}`}
                className="text-sm font-semibold text-navy"
              >
                {question} <span className="text-red-600">*</span>
              </label>
              <input
                id={`captcha-${action}`}
                name="challengeAnswer"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                required
                value={challengeAnswer}
                onChange={(e) => setChallengeAnswer(e.target.value)}
                placeholder="Enter number"
                className="w-full sm:w-36 rounded-lg border border-industrial-border bg-white px-3.5 py-2 text-sm text-navy placeholder:text-slate-400 focus:border-borewell focus:outline-none focus:ring-2 focus:ring-borewell/20"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
