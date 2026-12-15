"use client";

import { OPEN_COOKIE_SETTINGS_EVENT } from "./CookieConsentManager";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT))
      }
      className="text-slate-300 hover:text-accent transition-colors text-left"
    >
      Cookie Settings
    </button>
  );
}
