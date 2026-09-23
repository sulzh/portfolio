"use client";
import { useEffect, useState, type FormEvent } from "react";
import type { ContactResult } from "@/lib/contact";
import styles from "./ContactForm.module.css";
export default function ContactForm() {
  const [configured, setConfigured] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          setConfigured(data.configured === true);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setResult(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(25000),
      });
      const body = (await response.json()) as ContactResult;
      setResult(body);
      if (response.ok && body.ok) form.reset();
      else if (body.errors) {
        const first = Object.keys(body.errors)[0];
        (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      }
    } catch {
      setResult({
        ok: false,
        message:
          "Your message could not be confirmed. Please email me directly or try again.",
      });
    } finally {
      setSending(false);
    }
  }
  return (
    <form className={styles.form} onSubmit={submit} aria-busy={sending}>
      <div className={styles.row}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={!!result?.errors?.name}
          aria-describedby={result?.errors?.name ? "name-error" : undefined}
        />
        {result?.errors?.name && (
          <p id="name-error" className={styles.error}>
            {result.errors.name}
          </p>
        )}
      </div>
      <div className={styles.row}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={!!result?.errors?.email}
          aria-describedby={result?.errors?.email ? "email-error" : undefined}
        />
        {result?.errors?.email && (
          <p id="email-error" className={styles.error}>
            {result.errors.email}
          </p>
        )}
      </div>
      <div className={styles.row}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          placeholder="Tell me about your product, idea, or opportunity."
          aria-invalid={!!result?.errors?.message}
          aria-describedby={
            result?.errors?.message ? "message-error" : undefined
          }
        />
        {result?.errors?.message && (
          <p id="message-error" className={styles.error}>
            {result.errors.message}
          </p>
        )}
      </div>
      <div className={styles.honey} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={sending || !configured}>
        {sending ? "Sending…" : "Send message"}
        <span aria-hidden="true">↗</span>
      </button>
      {!configured && (
        <p className={styles.note}>
          The form is temporarily unavailable.{" "}
          <a href="mailto:a.sulzhyk@gmail.com">Email me directly ↗</a>
        </p>
      )}
      <p
        role="status"
        aria-live="polite"
        className={result?.ok ? styles.success : styles.error}
      >
        {result?.message}
      </p>
    </form>
  );
}
