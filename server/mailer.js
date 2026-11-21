import nodemailer from "nodemailer";

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function mailConfigured() {
  return process.env.MAIL_TRANSPORT === "json" || !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function transport() {
  if (process.env.MAIL_TRANSPORT === "json") return nodemailer.createTransport({ jsonTransport: true }); // local testing
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: (process.env.SMTP_USER || "").trim(), pass: (process.env.SMTP_PASS || "").replace(/\s+/g, "") },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
}

export async function sendLeadEmail(lead) {
  const to = process.env.MAIL_TO || "hr@cognisoftllc.com";
  const from = process.env.MAIL_FROM || process.env.SMTP_USER || to;
  const rows = [["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["Company", lead.company],
                ["Interested in", lead.interest], ["Page", lead.page], ["Message", lead.message]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:8px 12px;background:#f3f7fe;font-weight:700;vertical-align:top">${k}</td><td style="padding:8px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("");
  const info = await transport().sendMail({
    from: `"CogniSoft Website" <${from}>`,
    to,
    replyTo: `"${lead.name}" <${lead.email}>`,
    subject: `New website enquiry: ${lead.interest} — ${lead.name}`,
    text: `New enquiry from cognisoftllc.com\n\nName: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || "-"}\nCompany: ${lead.company || "-"}\nInterested in: ${lead.interest}\nPage: ${lead.page || "-"}\n\n${lead.message}`,
    html: `<div style="font-family:Arial,sans-serif;color:#0a0a0a"><h2 style="color:#0878F5">New enquiry from cognisoftllc.com</h2><table style="border-collapse:collapse;border:1px solid #e2e8f0">${rows}</table></div>`,
  });
  return info;
}
