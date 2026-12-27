"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const nextErrors: Errors = {};

    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (message.length < 10) nextErrors.message = "Write at least a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setReady(false);
      return;
    }

    const subject = encodeURIComponent(`DoosraDesk message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    setReady(true);
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-3xl border bg-card p-5 sm:p-6">
      <p className="text-sm leading-6 text-muted">
        This form does not store or send the message itself. Submit opens your email app with the text filled in, addressed to {siteConfig.contactEmail}.
      </p>
      <Field label="Name" name="name" error={errors.name} autoComplete="name" />
      <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-1 w-full rounded-2xl border bg-background px-3 py-2 outline-none ring-[#c4a15a] focus:ring-2"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-sm text-[#b3372f] dark:text-[#ff9a90]">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button type="submit" className="justify-self-start rounded-full bg-[#e0c36a] px-5 py-2.5 text-sm font-bold text-[#1c1408]">
        Open email app
      </button>
      {ready ? (
        <p className="text-sm text-muted" role="status">
          If your email app did not open, write to {siteConfig.contactEmail} directly.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  autoComplete: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-1 w-full rounded-2xl border bg-background px-3 py-2 outline-none ring-[#c4a15a] focus:ring-2"
      />
      {error ? (
        <p id={`${name}-error`} className="mt-1 text-sm text-[#b3372f] dark:text-[#ff9a90]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
