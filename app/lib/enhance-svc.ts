/**
 * Lead form for the Google Ads service landing pages (form[data-svc-lead]).
 * Serialised with Function.prototype.toString(), so it must be fully self-contained.
 *
 *  - validates name, business email and phone (with country code)
 *  - spam protection: hidden honeypot + minimum time on page before submit
 *  - POSTs JSON to the lead endpoint; the success message is shown ONLY after the
 *    server confirms the lead was saved
 *  - fires the GA4 / Google Ads conversion only on a confirmed save (never on button clicks)
 */
export type SvcEnhanceConfig = {
  endpoint: string;
  page: string;
  service: string;
  ga4Event?: string;
  adsSendTo?: string;
};

export function enhanceSvc(cfg: SvcEnhanceConfig) {
  const t0 = Date.now();
  const W = window as unknown as { dataLayer?: Record<string, unknown>[]; gtag?: (...a: unknown[]) => void };
  const dl = (W.dataLayer = W.dataLayer || []);

  document.querySelectorAll<HTMLFormElement>("form[data-svc-lead]").forEach((form) => {
    const box = form.parentElement!;
    const done = box.querySelector<HTMLElement>("[data-done]")!;
    const fail = form.querySelector<HTMLElement>("[data-fail]")!;
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const label = btn.innerHTML;
    const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;

    // Back button from the thank-you page restores this page from the browser cache with the
    // form still hidden. Bring back a fresh, empty form (and a new idempotency key for a new enquiry).
    window.addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      form.reset();
      delete form.dataset.key;
      delete form.dataset.busy;
      btn.disabled = false;
      btn.innerHTML = label;
      fail.hidden = true;
      done.hidden = true;
      form.hidden = false;
    });

    const setErr = (name: string, msg: string) => {
      const input = field(name);
      const err = form.querySelector<HTMLElement>(`[data-err="${name}"]`);
      if (!input || !err) return !msg;
      err.textContent = msg;
      err.hidden = !msg;
      if (msg) {
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", err.id);
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
      return !msg;
    };

    const nameError = (n: string) => {
      if (n.length < 2) return "Please enter your full name.";
      if (!/^[\p{L} .'-]+$/u.test(n) || !/\p{L}.*\p{L}/u.test(n)) return "Please enter your name using letters only.";
      if (/^(.)\1+$/u.test(n.replace(/\s/g, "").toLowerCase())) return "Please enter your real name.";
      return "";
    };
    const emailError = (e: string) => {
      if (!e) return "Please enter your business email.";
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e) || e.length > 120) return "Please enter a valid email address.";
      return "";
    };
    const digits = (v: string) => v.replace(/\D/g, "");
    const phoneError = (cc: string, p: string) => {
      if (!p) return "Please enter your phone number.";
      if (cc === "91") {
        if (!/^\d{10}$/.test(p)) return "Indian mobile numbers have 10 digits.";
        if (!/^[6-9]/.test(p)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
        if (new Set(p.split("")).size < 4 || /(\d)\1{5,}/.test(p) || ["9876543210", "9123456789", "9012345678"].includes(p))
          return "This doesn't look like a real mobile number. Please check it.";
        return "";
      }
      if (p.length < 6 || p.length > 14) return "Please enter a valid phone number.";
      return "";
    };
    const cleanPhone = (cc: string, v: string) => {
      let d = digits(v);
      if (d.startsWith(cc) && d.length > cc.length + 5) d = d.slice(cc.length);
      if (cc === "91" && d.length === 11 && d.startsWith("0")) d = d.slice(1);
      return d.slice(0, 14);
    };

    const phoneInput = field("phone") as HTMLInputElement;
    const ccSelect = field("cc") as HTMLSelectElement;
    phoneInput.addEventListener("input", () => {
      const d = digits(phoneInput.value).slice(0, 14);
      if (d !== phoneInput.value) phoneInput.value = d;
    });
    phoneInput.addEventListener("blur", () => { if (phoneInput.value) setErr("phone", phoneError(ccSelect.value, cleanPhone(ccSelect.value, phoneInput.value))); });
    const nameInput = field("name") as HTMLInputElement;
    nameInput.addEventListener("blur", () => { if (nameInput.value.trim()) setErr("name", nameError(nameInput.value.trim())); });
    const emailInput = field("email") as HTMLInputElement;
    emailInput.addEventListener("blur", () => { if (emailInput.value.trim()) setErr("email", emailError(emailInput.value.trim())); });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.dataset.busy) return;
      fail.hidden = true;
      const fd = new FormData(form);
      const get = (k: string) => String(fd.get(k) || "").trim();
      const name = get("name").replace(/\s+/g, " ");
      const email = get("email");
      const cc = get("cc") || "91";
      const phone = cleanPhone(cc, get("phone"));
      const company = get("company");
      const service = get("service");
      const budget = get("budget");
      const timeline = get("timeline");
      const description = get("description");

      const okName = setErr("name", nameError(name));
      const okEmail = setErr("email", emailError(email));
      const okPhone = setErr("phone", phoneError(cc, phone));
      const okService = setErr("service", service ? "" : "Please choose a service.");
      if (!okName || !okEmail || !okPhone || !okService) {
        const first = !okName ? "name" : !okEmail ? "email" : !okPhone ? "phone" : "service";
        (field(first) as HTMLElement).focus();
        return;
      }

      // Spam protection: hidden field must be empty, and real people take a few seconds to fill the form.
      if (get("website") || Date.now() - t0 < 2500) {
        fail.textContent = "Please wait a moment and try again.";
        fail.hidden = false;
        return;
      }

      const idempotencyKey = form.dataset.key || (form.dataset.key = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12));
      const utm: Record<string, string> = {};
      ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"].forEach((k) => {
        let v = "";
        try { v = new URLSearchParams(location.search).get(k) || sessionStorage.getItem("rl_" + k) || ""; } catch { /* storage blocked */ }
        if (v) utm[k] = v.slice(0, 200);
      });

      form.dataset.busy = "1";
      btn.disabled = true;
      btn.textContent = "Sending…";
      let saved = false;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(cfg.endpoint, {
          method: "POST",
          keepalive: true,
          signal: ctrl.signal,
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify({
            form: "service-lp",
            name, email, cc, phone, company, need: service, budget, timeline, details: description,
            utm, idempotencyKey,
            website: get("website"),
            page: location.pathname,
          }),
        });
        clearTimeout(timer);
        saved = res.ok;
      } catch {
        saved = false;
      }
      delete form.dataset.busy;
      btn.disabled = false;
      btn.innerHTML = label;

      if (!saved) {
        fail.textContent = "Sorry, your enquiry could not be sent. Please try again, or call us on +91 99906 13366.";
        fail.hidden = false;
        return;
      }

      // Confirmed lead: page-specific conversion (not fired for button clicks).
      dl.push({ event: "generate_lead", lp_page: cfg.page, service, form_location: form.dataset.svcLead });
      W.gtag?.("event", cfg.ga4Event || "generate_lead", { lp_page: cfg.page, service, form_location: form.dataset.svcLead });
      if (cfg.adsSendTo) W.gtag?.("event", "conversion", { send_to: cfg.adsSendTo, transaction_id: idempotencyKey });

      form.hidden = true;
      done.hidden = false;
      done.focus();
      // Same as the other rannlab.in forms: short pause so analytics beacons leave, then the thank-you page.
      setTimeout(() => { location.href = "/thank-you"; }, 300);
    });
  });
}
