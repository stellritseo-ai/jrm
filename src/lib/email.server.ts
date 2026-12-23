// email.server.ts — server-only. Never imported by client code.
// Sends website form notification emails via Zoho SMTP (nodemailer).
import nodemailer from "nodemailer";

export interface EmailPayload {
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  service?: string;
  message: string;
  source: string; // e.g. "contact_page", "lets_talk_page", "landing_page"
  extraRecipients?: string[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSmtpConfig() {
  const smtpEmail = (process.env.SMTP_EMAIL || "eva@stellrit.com").trim();
  const smtpPass = (process.env.SMTP_PASS || "").trim();
  const port = parseInt((process.env.SMTP_PORT || "465").trim(), 10) || 465;
  const host = (
    process.env.SMTP_HOST ||
    (smtpEmail.toLowerCase().includes("gmail.com") ? "smtp.gmail.com" : "smtppro.zoho.com")
  ).trim();
  const notifyEmail = (process.env.NOTIFY_EMAIL || smtpEmail).trim();

  return { smtpEmail, smtpPass, host, port, notifyEmail };
}

export async function sendNotificationEmail(payload: EmailPayload): Promise<void> {
  const { smtpEmail, smtpPass, host, port, notifyEmail } = getSmtpConfig();

  if (!smtpPass) {
    console.warn("[Email] SMTP_PASS not set. Skipping Zoho SMTP email notification.");
    return;
  }

  const sourceLabels: Record<string, string> = {
    contact_page: "Contact Page",
    lets_talk_page: "Let's Talk Page",
    landing_page: "Landing Page",
    website_form: "Website Form",
  };
  const sourceLabel = sourceLabels[payload.source] || payload.source;

  const safeName = escapeHtml(payload.senderName || "Website Visitor");
  const safeEmail = escapeHtml(payload.senderEmail || "");
  const safePhone = escapeHtml(payload.senderPhone || "");
  const safeService = escapeHtml(payload.service || "");
  const safeMessage = escapeHtml(payload.message || "").replace(/\n/g, "<br>");
  const safeSource = escapeHtml(sourceLabel);

  const htmlBody = `<div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f8f5;">
      <div style="background:#1c140d;padding:28px 36px;">
        <h1 style="color:#a5b89d;margin:0;font-size:18px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">JRM Construction</h1>
        <p style="color:#8a7a6a;margin:4px 0 0;font-size:12px;">New Website Inquiry — ${safeSource}</p>
      </div>
      <div style="padding:32px 36px;background:#ffffff;border:1px solid #eae8e1;border-top:none;">
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0ede8;color:#9a9a9a;font-size:11px;font-weight:700;text-transform:uppercase;width:130px;">Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0ede8;color:#1c140d;font-size:14px;font-weight:600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0ede8;color:#9a9a9a;font-size:11px;font-weight:700;text-transform:uppercase;">Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0ede8;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#577a4c;">${safeEmail}</a></td>
          </tr>
          ${safePhone ? `<tr><td style="padding:10px 0;border-bottom:1px solid #f0ede8;color:#9a9a9a;font-size:11px;font-weight:700;text-transform:uppercase;">Phone</td><td style="padding:10px 0;border-bottom:1px solid #f0ede8;font-size:14px;"><a href="tel:${safePhone}" style="color:#577a4c;">${safePhone}</a></td></tr>` : ""}
          ${safeService ? `<tr><td style="padding:10px 0;border-bottom:1px solid #f0ede8;color:#9a9a9a;font-size:11px;font-weight:700;text-transform:uppercase;">Service</td><td style="padding:10px 0;border-bottom:1px solid #f0ede8;color:#1c140d;font-size:14px;">${safeService}</td></tr>` : ""}
        </table>
        <div style="margin-top:20px;">
          <p style="color:#9a9a9a;font-size:11px;font-weight:700;text-transform:uppercase;margin-bottom:8px;">Message</p>
          <div style="background:#f9f8f5;border:1px solid #eae8e1;border-radius:8px;padding:16px;color:#333;font-size:14px;line-height:1.7;">${safeMessage}</div>
        </div>
        <div style="margin-top:28px;padding-top:20px;border-top:1px solid #eae8e1;">
          <a href="mailto:${safeEmail}" style="display:inline-block;background:#577a4c;color:#fff;text-decoration:none;padding:12px 24px;border-radius:8px;font-size:13px;font-weight:700;">Reply to ${safeName}</a>
        </div>
      </div>
      <div style="padding:16px 36px;background:#f9f8f5;border:1px solid #eae8e1;border-top:none;text-align:center;">
        <p style="color:#bbb;font-size:10px;margin:0;">JRM Construction Landscaping Design · San Antonio, TX</p>
      </div>
    </div>`;

  const textBody = [
    `New Website Inquiry — ${sourceLabel}`,
    `Name: ${payload.senderName}`,
    `Email: ${payload.senderEmail}`,
    payload.senderPhone ? `Phone: ${payload.senderPhone}` : "",
    payload.service ? `Service: ${payload.service}` : "",
    "",
    "Message:",
    payload.message,
  ]
    .filter(Boolean)
    .join("\n");

  const rawRecipients = [
    ...notifyEmail.split(","),
    ...(payload.extraRecipients || []),
  ]
    .map((e) => e.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const recipients = rawRecipients.filter((email) => {
    const key = email.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (recipients.length === 0) {
    recipients.push(smtpEmail);
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user: smtpEmail,
      pass: smtpPass,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  const info = await transporter.sendMail({
    from: `"JRM Construction" <${smtpEmail}>`,
    to: recipients.length === 1 ? recipients[0] : recipients,
    replyTo: payload.senderEmail || undefined,
    subject: `New Inquiry from ${payload.senderName} — ${sourceLabel}`,
    text: textBody,
    html: htmlBody,
  });

  console.log(
    `[Email via ${host}:${port}] Notification sent to ${recipients.join(", ")}. Message ID: ${info.messageId}`,
  );
}
