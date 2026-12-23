/**
 * Emails every valid lead to the team. Delivery is done by the Cloudflare Workers
 * entry (workers/app.js), which owns the EMAIL binding and registers
 * globalThis.sendLeadEmail. Elsewhere (local dev, Node) this does nothing.
 */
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

export function leadMessage(lead: Lead): LeadMessage {
  const utm = (k: string) => String(lead.utm[k] ?? "").trim().slice(0, 200);
  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Requirement", lead.need],
    ["Budget", lead.budget],
    ["Timeline", lead.timeline],
    ["Details", lead.details],
    ["Page", lead.page],
    ["UTM source", utm("utm_source")],
    ["UTM medium", utm("utm_medium")],
    ["UTM campaign", utm("utm_campaign")],
    ["Submitted", `${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`],
  ].filter(([, value]) => value);

  return {
    to: LEAD_TO,
    from: LEAD_FROM,
    ...(lead.email ? { replyTo: lead.email } : {}),
    subject: `New website lead: ${lead.name}`,
    text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    html: `<h2>New website lead</h2><table cellpadding="6">${rows
      .map(([label, value]) => `<tr><td valign="top"><b>${label}</b></td><td>${esc(value).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`,
  };
}

export function notifyLead(lead: Lead) {
  try {
    globalThis.sendLeadEmail?.(leadMessage(lead));
  } catch (err) {
    console.error("[lead] email notification failed", err);
  }
}
