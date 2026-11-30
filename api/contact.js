import { Configuration, SendApi } from "hostinger-mail-api-sdk";

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function contactEmailHtml({ name, email, subject, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br>");

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:32px 24px;background:#050816;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
    <div style="max-width:560px;margin:0 auto;">
      <h1 style="margin:0 0 16px;color:#ffffff;font-size:24px;">New portfolio message</h1>
      <p style="margin:0 0 24px;color:#94a3b8;font-size:14px;line-height:24px;">
        You received a new message through your portfolio contact form.
      </p>
      <p style="margin:16px 0 4px;color:#6366f1;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">From</p>
      <p style="margin:0;color:#e2e8f0;font-size:15px;">${safeName}</p>
      <p style="margin:16px 0 4px;color:#6366f1;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">Email</p>
      <p style="margin:0;font-size:15px;"><a href="mailto:${safeEmail}" style="color:#818cf8;">${safeEmail}</a></p>
      <p style="margin:16px 0 4px;color:#6366f1;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">Subject</p>
      <p style="margin:0;color:#e2e8f0;font-size:15px;">${safeSubject}</p>
      <hr style="border:0;border-top:1px solid rgba(255,255,255,0.1);margin:24px 0;" />
      <p style="margin:0 0 8px;color:#6366f1;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">Message</p>
      <p style="margin:0;padding:16px;border-radius:12px;background:rgba(255,255,255,0.06);color:#e2e8f0;font-size:15px;line-height:24px;">${safeMessage}</p>
    </div>
  </body>
</html>`;
}

export async function handleContact(body = {}) {
  const { name, email, subject, message } = body;

  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    return { status: 400, payload: { error: "All fields are required." } };
  }

  if (!isValidEmail(email)) {
    return { status: 400, payload: { error: "Invalid email address." } };
  }

  if (message.trim().length < 10) {
    return { status: 400, payload: { error: "Message must be at least 10 characters." } };
  }

  const token = process.env.HOSTINGER_MAIL_API_TOKEN;
  const mailboxResourceId = process.env.HOSTINGER_MAILBOX_RESOURCE_ID;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!token || !mailboxResourceId || !toEmail) {
    return {
      status: 500,
      payload: {
        error: "Email service is not configured. Add the Hostinger mail environment variables.",
      },
    };
  }

  const details = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  try {
    const api = new SendApi(new Configuration({ accessToken: token }));
    const response = await api.sendEmail(mailboxResourceId, {
      to: [toEmail],
      displayName: "Portfolio",
      subject: `[Portfolio] ${details.subject}`,
      text: [
        `New message from ${details.name} <${details.email}>`,
        "",
        `Subject: ${details.subject}`,
        "",
        details.message,
        "",
        `Reply to: ${details.email}`,
      ].join("\n"),
      html: contactEmailHtml(details),
    });

    if (response.status !== 204 && response.status !== 200) {
      console.error("Hostinger mail error status:", response.status);
      return { status: 502, payload: { error: "Failed to send email." } };
    }

    return { status: 200, payload: { success: true } };
  } catch (err) {
    console.error("Contact API error:", err?.response?.data || err);
    return {
      status: 500,
      payload: { error: "Something went wrong while sending your message." },
    };
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const result = await handleContact(req.body ?? {});
  return res.status(result.status).json(result.payload);
}
