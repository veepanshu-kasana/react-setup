/**
 * Emails every valid lead to the team. Delivery is done by the Cloudflare Workers
 * entry (workers/app.js), which owns the EMAIL binding and registers
 * globalThis.sendLeadEmail. Elsewhere (local dev, Node) this does nothing.
 */
import { SITE } from "../site";

const LEAD_TO = "deepak.kumar@rannlab.com";
const LEAD_FROM = { email: "info@rannlab.in", name: "RannLab Website" };

export type LeadMessage = {
  to: string;
  from: { email: string; name: string };
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
};

declare global {
  var sendLeadEmail: ((message: LeadMessage) => void) | undefined;
}

type Lead = {
  name: string;
  phone: string;
  email: string;
  company: string;
  need: string;
  budget: string;
  timeline: string;
  details: string;
  page: string;
  utm: Record<string, unknown>;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONT = "font-family:'Segoe UI',-apple-system,Roboto,Helvetica,Arial,sans-serif;";

const button = (href: string, label: string, bg: string, color: string, border: string) =>
  `<td class="btn" style="padding:0 8px 8px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td align="center" bgcolor="${bg}" style="border-radius:8px;border:1px solid ${border};"><a href="${esc(href)}" style="display:block;padding:11px 20px;${FONT}font-size:14px;line-height:20px;font-weight:600;color:${color};text-decoration:none;">${label}</a></td></tr></table></td>`;

const detailRow = ([label, value]: string[]) =>
  `<tr><td valign="top" width="130" style="padding:11px 12px 11px 0;border-top:1px solid #dde6e6;${FONT}font-size:13px;line-height:20px;color:#4f5e62;">${label}</td><td valign="top" style="padding:11px 0;border-top:1px solid #dde6e6;${FONT}font-size:14px;line-height:20px;font-weight:600;color:#121a1c;word-break:break-word;">${value}</td></tr>`;

export function leadMessage(lead: Lead): LeadMessage {
  const utm = (k: string) => String(lead.utm[k] ?? "").trim().slice(0, 200);
  const need = lead.need.replace(/\s+/g, " ");
  const submitted = `${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST`;
  const campaign = [utm("utm_source"), utm("utm_medium"), utm("utm_campaign")].filter(Boolean).join(" / ");
  // Only the path is taken from the form, so the link can never leave this site.
  let path = "/";
  try {
    path = new URL(lead.page, SITE.url).pathname;
  } catch {
    /* keep "/" */
  }

  const link = (href: string, label: string) =>
    `<a href="${esc(href)}" style="color:#0b6e6a;text-decoration:underline;">${esc(label)}</a>`;
  const tel = `tel:${lead.phone}`;
  const mailto = `mailto:${encodeURIComponent(lead.email).replace("%40", "@")}`;
  const whatsapp = `https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${lead.name.split(" ")[0]}, this is ${SITE.brand}. Thank you for your enquiry.`,
  )}`;

  const has = ([, value]: string[]) => value;
  const contact = [
    ["Phone", link(tel, lead.phone)],
    ["Email", lead.email && link(mailto, lead.email)],
    ["Company", esc(lead.company)],
    ["Budget", esc(lead.budget)],
    ["Timeline", esc(lead.timeline)],
    ["Page", link(SITE.url + path, `rannlab.in${path === "/" ? "" : path}`)],
    ["Campaign", esc(campaign)],
    ["Received", submitted],
  ].filter(has);

  const text = [
    ["Name", lead.name],
    ["Requirement", need],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Budget", lead.budget],
    ["Timeline", lead.timeline],
    ["Message", lead.details],
    ["Page", SITE.url + path],
    ["Campaign", campaign],
    ["Received", submitted],
  ]
    .filter(has)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  // Tables and inline styles, because Outlook ignores most modern CSS.
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>New website lead</title>
<style>@media (max-width:520px){.pad{padding-left:20px !important;padding-right:20px !important;}.btns{width:100% !important;}.btn{display:block !important;padding-right:0 !important;}}</style></head>
<body style="margin:0;padding:0;background:#f4f8f8;">
<div style="display:none;max-height:0;overflow:hidden;">${esc([need, lead.phone, lead.budget].filter(Boolean).join(" | "))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4f8f8"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #dde6e6;border-radius:12px;">
<tr><td class="pad" style="padding:20px 32px;border-bottom:1px solid #dde6e6;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding-right:10px;"><img src="${SITE.url}/icon-192.png" width="32" height="32" alt="" style="display:block;border:0;"></td><td style="${FONT}font-size:16px;line-height:24px;font-weight:700;color:#121a1c;">${SITE.brand}</td></tr></table></td></tr>
<tr><td class="pad" style="padding:28px 32px 20px;">
<p style="margin:0 0 4px;${FONT}font-size:14px;line-height:20px;color:#4f5e62;">New website lead</p>
<h1 style="margin:0;${FONT}font-size:26px;line-height:34px;font-weight:700;color:#121a1c;word-break:break-word;">${esc(lead.name)}</h1>
${need ? `<p style="margin:4px 0 0;${FONT}font-size:16px;line-height:24px;font-weight:600;color:#0b6e6a;">${esc(need)}</p>` : ""}
</td></tr>
<tr><td class="pad" style="padding:0 32px 16px;"><table role="presentation" class="btns" cellpadding="0" cellspacing="0" border="0"><tr>${button(tel, "Call", "#0b6e6a", "#ffffff", "#0b6e6a")}${button(whatsapp, "WhatsApp", "#ffffff", "#0b7a3b", "#0b7a3b")}${lead.email ? button(mailto, "Reply by email", "#ffffff", "#121a1c", "#b9c7c8") : ""}</tr></table></td></tr>
${lead.details ? `<tr><td class="pad" style="padding:0 32px 24px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#f4f8f8" style="padding:16px 18px;border-radius:8px;"><p style="margin:0 0 4px;${FONT}font-size:13px;line-height:20px;color:#4f5e62;">Message</p><p style="margin:0;${FONT}font-size:15px;line-height:23px;color:#121a1c;word-break:break-word;">${esc(lead.details).replace(/\r?\n/g, "<br>")}</p></td></tr></table></td></tr>` : ""}
<tr><td class="pad" style="padding:0 32px 24px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${contact.map(detailRow).join("")}</table></td></tr>
</table>
<p style="margin:16px 0 0;${FONT}font-size:12px;line-height:18px;color:#4f5e62;">Sent automatically by the enquiry form on rannlab.in</p>
</td></tr></table>
</body></html>`;

  return {
    to: LEAD_TO,
    from: LEAD_FROM,
    ...(lead.email ? { replyTo: lead.email } : {}),
    subject: `New website lead: ${lead.name}${need ? ` (${need})` : ""}`,
    text,
    html,
  };
}

export function notifyLead(lead: Lead) {
  try {
    globalThis.sendLeadEmail?.(leadMessage(lead));
  } catch (err) {
    console.error("[lead] email notification failed", err);
  }
}
