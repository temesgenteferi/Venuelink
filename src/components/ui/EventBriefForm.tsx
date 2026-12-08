"use client";

import { useState, type FormEvent } from "react";
import { web3forms } from "@/lib/forms";
import { Button } from "./Button";
import styles from "./EventBriefForm.module.css";

type Status = { kind: "idle" | "sending" | "ok" | "error"; text: string };

const IDLE: Status = { kind: "idle", text: "Goes straight to the Venuelink team. We reply by email." };

/** The event brief form. Sends the brief, name and email to the team through Web3Forms. */
export function EventBriefForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>(IDLE);
  const [invalid, setInvalid] = useState<Set<string>>(new Set());

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]"));
    const bad = fields.filter((f) => !f.value.trim() || !f.checkValidity());

    if (bad.length) {
      setInvalid(new Set(bad.map((f) => f.name)));
      bad[0].focus();
      const emailOnly = bad[0].type === "email" && bad[0].value.trim();
      setStatus({ kind: "error", text: emailOnly ? "Please check the email address." : "Please fill in the event, your name and email." });
      return;
    }

    setInvalid(new Set());
    setStatus({ kind: "sending", text: "Sending your brief…" });
    try {
      const res = await fetch(web3forms.endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || data.success === false) throw new Error("Send failed");
      form.reset();
      setStatus({ kind: "ok", text: "Brief sent. We will reply by email soon." });
    } catch {
      setStatus({ kind: "error", text: "Something went wrong. Please try again in a moment." });
    }
  }

  function onInput(name: string) {
    if (invalid.has(name)) {
      const next = new Set(invalid);
      next.delete(name);
      setInvalid(next);
    }
    if (status.kind === "error" || status.kind === "ok") setStatus(IDLE);
  }

  const sending = status.kind === "sending";

  return (
    <form
      className={[styles.form, className].filter(Boolean).join(" ")}
      action={web3forms.endpoint}
      method="POST"
      noValidate
      onSubmit={onSubmit}
      aria-busy={sending}
    >
      <input type="hidden" name="access_key" value={web3forms.accessKey} />
      <input type="hidden" name="subject" value={web3forms.subject} />
      <input type="hidden" name="from_name" value={web3forms.fromName} />
      <input type="checkbox" name="botcheck" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className={styles.field}>
        <label htmlFor="brief" className={styles.label}>
          Describe Your Event
        </label>
        <textarea
          id="brief"
          name="brief"
          rows={5}
          required
          aria-invalid={invalid.has("brief") || undefined}
          onInput={() => onInput("brief")}
          className={styles.input}
          placeholder="For example: a product launch for 180 guests on Saturday, 14 Nov 2026. Somewhere with daylight and a stage, in Lisbon if possible."
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={invalid.has("name") || undefined}
            onInput={() => onInput("name")}
            className={styles.input}
            placeholder="Maya Reyes"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Work Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={invalid.has("email") || undefined}
            onInput={() => onInput("email")}
            className={styles.input}
            placeholder="maya@northlight.events"
          />
        </div>
      </div>

      <div className={styles.foot}>
        <p className={styles.status} data-kind={status.kind} role="status" aria-live="polite">
          {status.kind === "ok" ? <span className={styles.dot} aria-hidden="true" /> : null}
          {status.text}
        </p>
        <Button variant="primary" buttonProps={{ type: "submit", disabled: sending }}>
          {sending ? "Sending…" : "Send Brief"}
        </Button>
      </div>
    </form>
  );
}
