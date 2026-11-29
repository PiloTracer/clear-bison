"use client";

import { useLocale } from "@/i18n/LocaleProvider";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.langAria}>
      <button type="button" lang="en" aria-label="English" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>
        EN
      </button>
      <button type="button" lang="es" aria-label="Español" aria-pressed={locale === "es"} onClick={() => setLocale("es")}>
        ES
      </button>
    </div>
  );
}
