"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

export interface CaptchaState {
  isValid: boolean;
  answer: string;
}

interface CaptchaFieldProps {
  action: string;
  resetNonce: number;
  onChange: (state: CaptchaState) => void;
}

function randomInt(min: number, max: number): number {
  const span = max - min + 1;
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return min + (arr[0] % span);
  }
  return min + Math.floor(Math.random() * span);
}

export function CaptchaField({
  action,
  resetNonce,
  onChange,
}: CaptchaFieldProps) {
  const [nums, setNums] = useState<{ a: number; b: number }>({ a: 5, b: 3 });
  const [answer, setAnswer] = useState("");

  const regenerate = useCallback(() => {
    setNums({ a: randomInt(2, 12), b: randomInt(1, 9) });
    setAnswer("");
  }, []);

  useEffect(() => {
    regenerate();
  }, [regenerate, resetNonce]);

  useEffect(() => {
    const parsed = Number(answer.trim());
    const isValid =
      answer.trim().length > 0 &&
      Number.isInteger(parsed) &&
      parsed === nums.a + nums.b;
    onChange({ isValid, answer });
  }, [answer, nums.a, nums.b, onChange]);

  return (
    <div className="rounded-xl border border-industrial-border bg-industrial-bg/70 p-4">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
          <ShieldCheck className="h-4 w-4 text-forest" aria-hidden="true" />
          <span>Human Verification (CAPTCHA)</span>
        </span>
        <button
          type="button"
          onClick={regenerate}
          className="inline-flex items-center gap-1 text-xs font-semibold text-borewell hover:text-navy"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>New Check</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <label
          htmlFor={`captcha-${action}`}
          className="text-sm font-semibold text-navy"
        >
          Security check: What is {nums.a} + {nums.b}?{" "}
          <span className="text-red-600">*</span>
        </label>
        <input
          id={`captcha-${action}`}
          name="captchaAnswer"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          required
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Enter number"
          className="w-full sm:w-36 rounded-lg border border-industrial-border bg-white px-3.5 py-2 text-sm text-navy placeholder:text-slate-400 focus:border-borewell focus:outline-none focus:ring-2 focus:ring-borewell/20"
        />
      </div>
    </div>
  );
}
