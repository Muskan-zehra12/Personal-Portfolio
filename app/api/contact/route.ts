import { NextResponse } from "next/server";
import { owner } from "@/data/portfolio";
import { validateContactPayload } from "@/lib/validations";

export async function POST(request: Request) {
  const validation = validateContactPayload(await request.json().catch(() => null));
  if (!validation.ok) {
    return NextResponse.json({ message: Object.values(validation.errors)[0] ?? "Check the form fields." }, { status: 400 });
  }

  const { name, email, subject, message } = validation.data;

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    const mailto = `mailto:${owner.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )}`;
    return NextResponse.json(
      {
        message: "Email service is not configured yet. Please use the email link as a fallback.",
        mailto,
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL,
        reply_to: email,
        subject: `Portfolio inquiry: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ message: "Email delivery is unavailable. Please email directly." }, { status: 502 });
    }

    return NextResponse.json({ message: "Thanks. Your message has been sent." });
  } catch {
    return NextResponse.json({ message: "Email delivery is unavailable. Please email directly." }, { status: 502 });
  }
}
