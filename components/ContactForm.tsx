"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionary";

type Status = "idle" | "loading" | "success" | "error";
type FormDict = Dictionary["contactSection"]["form"];

function messageForErrorCode(code: unknown, errors: FormDict["errors"]): string {
  switch (code) {
    case "validation":
      return errors.validation;
    case "not_configured":
      return errors.notConfigured;
    case "send_failed":
      return errors.sendFailed;
    default:
      return errors.generic;
  }
}

/** A wa.me link with the greeting already written, naming what they picked if they did. */
function whatsappHref(form: FormDict, whatsapp: string, need: string) {
  const text = need
    ? form.whatsappWithNeed.replace("{need}", need.charAt(0).toLowerCase() + need.slice(1))
    : form.whatsappGreeting;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}

export default function ContactForm({
  form,
  whatsapp,
  phoneDisplay,
}: {
  form: FormDict;
  whatsapp: string;
  phoneDisplay: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [need, setNeed] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const el = e.currentTarget;
    const data = new FormData(el);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          need,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(messageForErrorCode(body?.error, form.errors));
      }

      setStatus("success");
      el.reset();
      setNeed("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : form.errors.generic);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-11 flex flex-col gap-[18px]">
      <fieldset>
        <legend className="mb-2 font-mono text-xs font-medium text-ink">{form.needLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {form.needs.map((n) => (
            <label key={n} className="cursor-pointer">
              <input
                type="radio"
                name="need"
                value={n}
                checked={need === n}
                onChange={() => setNeed(n)}
                className="peer sr-only"
              />
              {/* The look comes from state, not :checked: Safari can skip repainting a hidden input's sibling. */}
              <span
                className={`block rounded-full border px-4 py-2 text-[15px] transition peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy ${
                  need === n ? "border-navy bg-navy text-white" : "border-cream-border bg-white text-ink hover:border-ink"
                }`}
              >
                {n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col gap-2">
        <a
          href={whatsappHref(form, whatsapp, need)}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-[10px] self-start rounded-[10px] bg-[#167a45] px-[26px] py-[15px] font-sans text-base font-semibold text-white transition hover:-translate-y-px hover:bg-[#11663a]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 01-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.41 9.41 0 01-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.38 9.38 0 012.76 6.68c0 5.2-4.24 9.44-9.44 9.44zm8.04-17.48A11.3 11.3 0 0012.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.65l6.04-1.58a11.34 11.34 0 005.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.33-8.04z" />
          </svg>
          {form.whatsappLabel}
        </a>
        <p className="text-sm text-cream-muted">{form.whatsappNote.replace("{phone}", phoneDisplay)}</p>
      </div>
      <div className="flex items-center gap-4 pt-1">
        <span aria-hidden="true" className="h-px flex-1 bg-cream-border" />
        <p className="text-sm text-cream-muted">{form.emailDivider}</p>
        <span aria-hidden="true" className="h-px flex-1 bg-cream-border" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-ink">{form.nameLabel}</span>
          <input
            type="text"
            name="name"
            required
            placeholder={form.namePlaceholder}
            className="rounded-[10px] border border-ash bg-white px-4 py-[14px] font-sans text-base text-ink outline-none transition focus:border-navy"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-ink">{form.emailLabel}</span>
          <input
            type="email"
            name="email"
            required
            placeholder={form.emailPlaceholder}
            className="rounded-[10px] border border-ash bg-white px-4 py-[14px] font-sans text-base text-ink outline-none transition focus:border-navy"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-mono text-xs font-medium text-ink">{form.messageLabel}</span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder={form.messagePlaceholder}
          className="resize-y rounded-[10px] border border-ash bg-white px-4 py-[14px] font-sans text-base leading-[1.5] text-ink outline-none transition focus:border-navy"
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-[10px] self-start rounded-[10px] bg-navy px-[26px] py-[15px] font-sans text-base font-semibold text-white transition hover:-translate-y-px hover:bg-navy-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "loading" ? form.sendingLabel : form.submitLabel}
        <span className="font-mono text-[15px]">&rarr;</span>
      </button>

      {status === "success" && (
        <p role="status" aria-live="polite" className="text-sm font-medium text-navy">
          {form.successMessage}
        </p>
      )}
      {status === "error" && (
        <p role="alert" aria-live="assertive" className="text-sm font-medium text-red-700">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
