import { NextRequest, NextResponse } from "next/server";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const REQUEST_TIMEOUT_MS = 10_000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawName = String(body?.name ?? "").trim();
    const rawPhone = String(body?.phone ?? "").trim();
    const rawCountryCode = String(body?.countryCode ?? "").trim();
    const rawEmail = String(body?.email ?? "").trim();
    const rawSource = String(body?.source ?? "Website Enquiry").trim();

    if (!rawName || !rawPhone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server email configuration is missing." },
        { status: 500 }
      );
    }

    // Avoid duplicating country code if the form already included it
    const formattedPhone =
      rawCountryCode && !rawPhone.startsWith("+")
        ? `${rawCountryCode.startsWith("+") ? rawCountryCode : `+${rawCountryCode}`} ${rawPhone}`
        : rawPhone;

    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Eldeco Quintessence <onboarding@resend.dev>";
    const toEmail =
      process.env.LEAD_RECIPIENT_EMAIL ||
      process.env.LEAD_NOTIFICATION_EMAIL ||
      "realtyfmleads@gmail.com";

    const safeName = escapeHtml(rawName);
    const safePhone = escapeHtml(formattedPhone);
    const safeTelHref = escapeHtml(formattedPhone.replace(/\s+/g, ""));
    const safeEmail = rawEmail ? escapeHtml(rawEmail) : "Not provided";
    const safeSource = escapeHtml(rawSource);

    const html = `
      <div style="font-family: Arial, sans-serif; background: #F8F7F3; color: #141917; padding: 28px; border: 1px solid #E0DDD3; border-top: 3px solid #0E6B43; border-radius: 6px; max-width: 560px; margin: 0 auto;">
        <div style="border-bottom: 1px solid #E0DDD3; padding-bottom: 14px; margin-bottom: 18px;">
          <span style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #0E6B43; font-weight: bold;">
            Eldeco 7 Peaks Residences &bull; Greater Noida
          </span>
          <h2 style="margin: 6px 0 0 0; font-family: Georgia, serif; font-size: 22px; color: #141917;">
            New Website Enquiry
          </h2>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 9px 0; color: #545C58; width: 130px; font-weight: bold;">Full Name</td>
            <td style="padding: 9px 0; color: #141917; font-weight: bold;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 9px 0; color: #545C58; font-weight: bold;">Phone</td>
            <td style="padding: 9px 0;">
              <a href="tel:${safeTelHref}" style="color: #0E6B43; text-decoration: none; font-weight: bold;">${safePhone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 9px 0; color: #545C58; font-weight: bold;">Email</td>
            <td style="padding: 9px 0; color: #141917;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 9px 0; color: #545C58; font-weight: bold;">Source</td>
            <td style="padding: 9px 0; color: #094A2E; font-weight: bold;">${safeSource}</td>
          </tr>
        </table>

        <p style="font-size: 11px; color: #545C58; margin: 22px 0 0 0; padding-top: 12px; border-top: 1px solid #E0DDD3;">
          UP RERA: UPRERAPRJ106523/01/2026 &bull; Sent to ${escapeHtml(toEmail)}
        </p>
      </div>
    `;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(RESEND_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: rawEmail || undefined,
          subject: `New Lead: ${rawName} — Eldeco 7 Peaks`,
          html,
        }),
        signal: controller.signal,
      });

      const result = (await response.json().catch(() => ({}))) as {
        id?: string;
        message?: string;
      };

      if (!response.ok) {
        return NextResponse.json(
          { error: result.message || "Failed to send enquiry email." },
          { status: response.status }
        );
      }

      return NextResponse.json({ success: true, id: result.id ?? null }, { status: 200 });
    } catch (fetchErr: unknown) {
      if (fetchErr instanceof Error && fetchErr.name === "AbortError") {
        return NextResponse.json(
          { error: "Email service timed out. Please try again." },
          { status: 504 }
        );
      }
      throw fetchErr;
    } finally {
      clearTimeout(timeoutId);
    }
  } catch (err: unknown) {
    console.error("Lead API Route Error:", err);
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}