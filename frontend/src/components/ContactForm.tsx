"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { useLocale } from "@/i18n/LocaleProvider";
import { isOptionId, OPTION_IDS, type OptionId } from "@/i18n/messages";

type Status = "idle" | "sending" | "success" | "fail" | "network";

function readOption() {
  const option = new URLSearchParams(window.location.search).get("option") ?? "";
  return isOptionId(option) ? option : "";
}

export function ContactForm() {
  const { t } = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [option, setOption] = useState<OptionId | "">("");

  useEffect(() => {
    const sync = () => setOption(readOption());

    // Keep the draft while switching between engagement links on this page.
    function openContact(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.hash !== "#contact" || link.origin !== window.location.origin || link.pathname !== window.location.pathname) return;

      event.preventDefault();
      if (link.href !== window.location.href) window.history.pushState(null, "", link.href);
      sync();
      const section = document.getElementById("contact");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView();
    }

    sync();
    window.addEventListener("popstate", sync);
    document.addEventListener("click", openContact);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", openContact);
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          option: String(data.get("option") ?? ""),
          message: String(data.get("message") ?? "").trim(),
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setStatus("fail");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("network");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-form__grid">
        <label>
          {t.contact.name}
          <input name="name" type="text" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          {t.contact.email}
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label>
        {t.contact.option}
        <select name="option" value={option} onChange={(event) => {
          const value = event.target.value;
          const selected = isOptionId(value) ? value : "";
          setOption(selected);
          const url = new URL(window.location.href);
          if (selected) url.searchParams.set("option", selected);
          else url.searchParams.delete("option");
          url.hash = "contact";
          window.history.replaceState(null, "", url);
        }}>
          <option value="">{t.contact.optionBlank}</option>
          {OPTION_IDS.map((id) => <option value={id} key={id}>{t.contact.optionLabels[id]}</option>)}
        </select>
      </label>
      <label>
        {t.contact.message}
        <textarea name="message" required rows={4} maxLength={4000} placeholder={t.contact.placeholder} />
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.contact.submitting : t.contact.submit}<Icon name="arrow" size={17} />
      </button>
      <p className={`contact-form__status is-${status}`} role="status">
        {status !== "idle" && status !== "sending" ? t.contact[status] : null}
      </p>
    </form>
  );
}
