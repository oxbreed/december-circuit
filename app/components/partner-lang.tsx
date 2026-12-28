"use client";

import { useSyncExternalStore } from "react";

export type PartnerLang = "en" | "fr";

const STORAGE_KEY = "dd_partner_lang";
const EVENT_NAME = "dd-partner-lang";

function readStoredLang(): PartnerLang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT_NAME, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(EVENT_NAME, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function usePartnerLang() {
  const lang = useSyncExternalStore(subscribe, readStoredLang, () => "en" as const);

  function setLang(next: PartnerLang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Language still updates for this view.
    }
    window.dispatchEvent(new Event(EVENT_NAME));
  }

  return { lang, setLang };
}

export function PartnerLangSwitch({
  lang,
  onChange,
}: {
  lang: PartnerLang;
  onChange: (lang: PartnerLang) => void;
}) {
  return (
    <nav aria-label={lang === "fr" ? "Langue des partenaires" : "Partner language"} className="flex flex-wrap gap-2">
      {(["en", "fr"] as const).map((code) => {
        const active = code === lang;
        const label = code === "en" ? "English" : "Français";
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`inline-flex min-h-11 items-center border px-4 text-sm ${
              active
                ? "border-ink bg-ink text-chart"
                : "border-ink/25 bg-paper text-ink hover:border-oxide hover:text-oxide"
            }`}
          >
            {label}
          </button>
        );
      })}
    </nav>
  );
}
