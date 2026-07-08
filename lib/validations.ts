export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
};

export type ValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: Partial<Record<keyof ContactPayload, string>> };

const limits = {
  name: 80,
  email: 120,
  subject: 120,
  message: 1200,
};

export function validateContactPayload(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, errors: { message: "Invalid request." } };
  }

  const source = input as Record<string, unknown>;
  const data: ContactPayload = {
    name: String(source.name ?? "").trim(),
    email: String(source.email ?? "").trim(),
    subject: String(source.subject ?? "").trim(),
    message: String(source.message ?? "").trim(),
    company: String(source.company ?? "").trim(),
  };

  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  if (data.company) errors.company = "Spam check failed.";
  if (data.name.length < 2 || data.name.length > limits.name) errors.name = "Enter a name between 2 and 80 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > limits.email) errors.email = "Enter a valid email address.";
  if (data.subject.length < 3 || data.subject.length > limits.subject) errors.subject = "Enter a subject between 3 and 120 characters.";
  if (data.message.length < 20 || data.message.length > limits.message) errors.message = "Enter a message between 20 and 1200 characters.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
