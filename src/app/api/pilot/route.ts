import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = 2000;

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, MAX_LENGTH);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { email, name, organization, message } = (body ?? {}) as Record<string, unknown>;
  const cleanEmail = clean(email);

  if (!EMAIL_RE.test(cleanEmail)) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const submission = {
    email: cleanEmail,
    name: clean(name),
    organization: clean(organization),
    message: clean(message),
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("Pilot request received (RESEND_API_KEY not set):", submission);
    return Response.json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "MedBench <onboarding@resend.dev>",
      to: process.env.PILOT_NOTIFICATION_EMAIL ?? "tejvirmann11@gmail.com",
      replyTo: submission.email,
      subject: "New MedBench pilot request",
      text: [
        `Email: ${submission.email}`,
        `Name: ${submission.name || "—"}`,
        `Organization: ${submission.organization || "—"}`,
        "",
        submission.message || "(no message)",
      ].join("\n"),
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to send pilot request email:", error);
    return Response.json(
      { ok: false, error: "Something went wrong on our end. Please email us directly." },
      { status: 502 },
    );
  }
}
