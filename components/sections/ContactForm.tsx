"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message ?? "Unable to send message.");
      setState("success");
      setMessage(result.message ?? "Message received.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unable to send message.");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" maxLength={80} placeholder="Your name" />
        <Field id="email" label="Email" type="email" maxLength={120} placeholder="you@example.com" />
      </div>
      <Field id="subject" label="Subject" maxLength={120} placeholder="Role, collaboration, or project inquiry" />
      <div className="grid gap-2">
        <label htmlFor="message" className="form-label">
          Message
        </label>
        <textarea id="message" name="message" required minLength={20} maxLength={1200} rows={6} className="form-input resize-none" placeholder="Share the opportunity, timeline, and the best way to respond." />
      </div>
      <button className="button button-primary h-12 w-full" type="submit" disabled={state === "loading"}>
        <Send size={17} />
        {state === "loading" ? "Sending..." : "Send Message"}
      </button>
      {message ? (
        <p className={state === "success" ? "form-success" : "form-error"} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({ id, label, type = "text", maxLength, placeholder }: { id: string; label: string; type?: string; maxLength: number; placeholder: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input id={id} name={id} type={type} required maxLength={maxLength} className="form-input" placeholder={placeholder} />
    </div>
  );
}
