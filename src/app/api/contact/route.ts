import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ success: true }); // honeypot

  const name = str(body.name, 200);
  const email = str(body.email, 200);
  const inquiryType = str(body.inquiryType, 100);
  const message = str(body.message, 5000);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    await resend.emails.send({
      from: "Trance Medicine <heal@trancemedicine.com>",
      to: ["the8thfire@outlook.com"],
      replyTo: email,
      subject: `[${inquiryType || "Contact"}] Message from ${name}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; color: #2F2925; padding: 32px;">
          <h2 style="color: #8A4F36; margin-bottom: 8px;">New message from ${escapeHtml(name)}</h2>
          <p style="color: #B38A32; font-size: 14px; margin-bottom: 24px;">${escapeHtml(inquiryType || "General inquiry")}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <div style="margin-top: 24px; padding: 20px; background: #EADDC8; border-left: 3px solid #D9AA3A;">
            <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
