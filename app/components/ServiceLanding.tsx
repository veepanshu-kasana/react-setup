import { SITE, TRACKING, waLink } from "../site";
import { enhance } from "../lib/enhance";
import { enhanceSvc } from "../lib/enhance-svc";
import { BUDGETS, DIAL_CODES, SUCCESS_MESSAGE, SVC_PAGES, TIMELINES, type SvcIcon, type SvcPage } from "../services/content";
import * as I from "./icons";
import { DevicesShowcase, Scene, SystemShowcase } from "./ServiceScenes";

/** Google Ads service landing pages: same design system as the e-commerce pages, focused layout. */

const PRIVACY_URL = "https://rannlab.com/privacy-policy/";

const Cloud = ({ className = "size-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 0 0 4.5 12.5 3.5 3.5 0 0 0 6 19z" /></svg>
);
const Plug = ({ className = "size-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5" /></svg>
);

const ICONS: Record<SvcIcon, (p: { className?: string }) => React.JSX.Element> = {
  layout: I.Layout, cart: I.Cart, layers: I.Layers, refresh: I.Refresh, target: I.Target, code: I.Code,
  wrench: I.Wrench, cloud: Cloud, plug: Plug, bolt: I.Bolt, chat: I.Chat, mobile: I.Mobile,
};

const ACCENTS = [
  { tile: "from-teal-300 to-teal-600", bar: "from-teal-300 via-teal-500 to-teal-700", glow: "rgb(var(--kr5) / 0.35)" },
  { tile: "from-amber-300 to-orange-600", bar: "from-amber-300 via-orange-400 to-orange-600", glow: "rgb(245 158 11 / 0.35)" },
  { tile: "from-violet-300 to-fuchsia-600", bar: "from-violet-300 via-violet-500 to-fuchsia-600", glow: "rgb(139 92 246 / 0.35)" },
  { tile: "from-rose-300 to-pink-600", bar: "from-rose-300 via-rose-500 to-pink-600", glow: "rgb(244 63 94 / 0.32)" },
  { tile: "from-sky-300 to-blue-600", bar: "from-sky-300 via-sky-500 to-blue-600", glow: "rgb(14 165 233 / 0.33)" },
  { tile: "from-lime-300 to-green-600", bar: "from-lime-300 via-lime-500 to-green-600", glow: "rgb(101 163 13 / 0.33)" },
];
const acc = (i: number) => ACCENTS[i % ACCENTS.length];

const NAV = [
  ["#services", "Services"],
  ["#why", "Why RannLab"],
  ["#process", "Process"],
  ["#faq", "FAQ"],
] as const;

function WaButton({ page, location, className = "", label = "Chat on WhatsApp" }: { page: SvcPage; location: string; className?: string; label?: string }) {
  return (
    <a href={waLink(`Hi RannLab, I'd like to discuss ${page.name.toLowerCase()} for my business.`)} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc={location} className={`btn btn-wa ${className}`}>
      <I.WhatsApp /> {label}
    </a>
  );
}

function SectionHead({ eyebrow, title, sub, id, dark = false }: { eyebrow: string; title: string; sub?: string; id: string; dark?: boolean }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className={`eyebrow ${dark ? "eyebrow-dark" : "text-teal-700"}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-3 text-[1.7rem] leading-tight font-bold sm:text-[2.2rem] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${dark ? "text-white/75" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <a href="#top" className="shrink-0">
          <img src="/brand/rannlab-logo-200.webp" srcSet="/brand/rannlab-logo-200.webp 200w, /brand/rannlab-logo.webp 398w" sizes="170px" alt="RannLab Technologies" width={170} height={34} className="h-[30px] w-auto sm:h-[34px]" />
        </a>
        <nav aria-label="Page sections" className="hidden lg:block">
          <ul className="flex gap-8 text-[0.95rem] font-semibold text-ink-2">
            {NAV.map(([href, label]) => (
              <li key={href}><a className="transition-colors hover:text-teal-700" href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${SITE.phoneE164}`} data-track="call_click" data-loc="header" className="hidden items-center gap-2 px-1 py-2 font-semibold text-ink md:inline-flex">
            <span className="grid size-8 place-items-center rounded-full bg-teal-50 text-teal-700"><I.Phone className="size-4" /></span>
            {SITE.phoneDisplay}
          </a>
          <a href="#enquiry" data-track="cta_click" data-loc="header" className="btn btn-primary btn-sm">Talk to Our Team</a>
        </div>
      </div>
    </header>
  );
}

function LeadForm({ page }: { page: SvcPage }) {
  const f = (s: string) => `lp-${s}`;
  return (
    <div>
      <form data-svc-lead="hero" action="#enquiry" method="post" noValidate aria-labelledby={f("h")} className="svc-form relative rounded-[1.4rem] bg-white p-5 text-ink sm:px-6 sm:py-5">
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-teal-800">
          <span className="size-2 rounded-full bg-teal-500" aria-hidden="true" /> Free consultation · No obligation
        </p>
        <h2 id={f("h")} className="text-xl font-bold sm:text-[1.3rem]">Tell us about your project</h2>

        <div className="mt-3 grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
          <div>
            <label htmlFor={f("name")} className="label">Full name</label>
            <input id={f("name")} name="name" autoComplete="name" required minLength={2} maxLength={80} className="field" />
            <p id={f("name-err")} data-err="name" className="err" hidden />
          </div>
          <div>
            <label htmlFor={f("email")} className="label">Business email</label>
            <input id={f("email")} name="email" type="email" autoComplete="email" required maxLength={120} className="field" placeholder="you@company.com" />
            <p id={f("email-err")} data-err="email" className="err" hidden />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={f("phone")} className="label">Phone</label>
            <div className="flex">
              <label htmlFor={f("cc")} className="sr-only">Country code</label>
              <select id={f("cc")} name="cc" defaultValue="91" autoComplete="tel-country-code" className="field !w-auto max-w-[9.5rem] rounded-r-none border-r-0 bg-surface pr-2 text-sm">
                {DIAL_CODES.map(([code, label]) => (
                  <option key={code} value={code}>{label}</option>
                ))}
              </select>
              <input id={f("phone")} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={14} placeholder="98765 43210" className="field rounded-l-none" />
            </div>
            <p id={f("phone-err")} data-err="phone" className="err" hidden />
          </div>
          <div>
            <label htmlFor={f("service")} className="label">Service</label>
            <select id={f("service")} name="service" required className="field" defaultValue={page.preselect}>
              {page.serviceOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
            <p id={f("service-err")} data-err="service" className="err" hidden />
          </div>
          <div>
            <label htmlFor={f("budget")} className="label">Estimated budget <span className="font-normal text-muted">(optional)</span></label>
            <select id={f("budget")} name="budget" className="field" defaultValue="">
              <option value="">Select budget</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={f("company")} className="label">Company <span className="font-normal text-muted">(optional)</span></label>
            <input id={f("company")} name="company" autoComplete="organization" maxLength={120} className="field" />
          </div>
          <div>
            <label htmlFor={f("timeline")} className="label">Timeline <span className="font-normal text-muted">(optional)</span></label>
            <select id={f("timeline")} name="timeline" className="field" defaultValue="">
              <option value="">Select timeline</option>
              {TIMELINES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={f("description")} className="label">Project description <span className="font-normal text-muted">(optional)</span></label>
            <textarea id={f("description")} name="description" rows={2} maxLength={1000} className="field resize-y !min-h-[3rem]" placeholder={page.descPlaceholder} />
          </div>
        </div>

        {/* Spam trap: hidden from people, bots tend to fill it in */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor={f("website")}>Leave this field empty</label>
          <input id={f("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <p data-fail role="alert" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-800" hidden />
        <button type="submit" className="btn btn-primary mt-3 w-full text-lg">
          Connect With Us <I.Arrow />
        </button>
        <p className="mt-2.5 flex items-start justify-center gap-1.5 text-center text-xs leading-snug text-muted">
          <I.Shield className="mt-px size-4 shrink-0" />
          <span>By submitting, you agree that RannLab may contact you about your enquiry. Read our <a href={PRIVACY_URL} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-teal-700">Privacy Policy</a>.</span>
        </p>
      </form>

      <div data-done hidden tabIndex={-1} role="status" aria-live="polite" className="rounded-[1.4rem] bg-white p-6 text-ink sm:p-8">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-success-50 text-success"><I.Check className="size-6" /></div>
        <p className="mt-4 text-center text-xl font-bold">Thank you!</p>
        <p className="mt-2 text-center text-muted">{SUCCESS_MESSAGE}</p>
        <p className="mt-5 text-center text-sm text-muted">
          Need to talk now? Call{" "}
          <a className="font-semibold text-teal-700 underline" href={`tel:${SITE.phoneE164}`} data-track="call_click" data-loc="form-success">{SITE.phoneDisplay}</a>
        </p>
      </div>
    </div>
  );
}

function Hero({ page }: { page: SvcPage }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero hero-story band-dark" data-hero>
      <div className="hero-aurora" aria-hidden="true"><i /><i /><i /></div>
      <canvas className="dot-wave" data-wave aria-hidden="true" />
      <div className="container-x grid gap-8 pb-10 pt-8 lg:grid-cols-[1fr_minmax(0,31rem)] lg:items-center lg:gap-12 lg:pb-12 lg:pt-5">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-3 py-1 text-sm font-semibold text-teal-100 ring-1 ring-teal-300/30">
            <span className="size-2 rounded-full bg-teal-300" aria-hidden="true" /> {page.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-4 text-[2rem] font-bold leading-[1.12] sm:text-[2.4rem] lg:text-[2.6rem]">
            {page.h1[0]} <span className="why-grad">{page.h1[1]}</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">{page.intro}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#enquiry" data-track="cta_click" data-loc="hero" className="btn cta-primary">Talk to Our Team <I.Arrow /></a>
            <WaButton page={page} location="hero" />
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
            {page.trust.map((t) => (
              <li key={t} className="flex items-center gap-2"><I.Check className="size-4 text-teal-300" /> {t}</li>
            ))}
          </ul>
        </div>
        <div id="enquiry" className="form-stack svc-floats scroll-mt-24" data-formstack>
          <div className="quote-halo" aria-hidden="true" />
          <span className="quote-float quote-float-1" aria-hidden="true"><I.Chat className="size-4" /> {page.floats[0]}</span>
          <span className="quote-float quote-float-2" aria-hidden="true"><I.Shield className="size-4" /> {page.floats[2]}</span>
          <div className="form-card quote-card"><LeadForm page={page} /></div>
        </div>
      </div>
    </section>
  );
}

const SVC_TINTS = [
  "from-teal-50 via-cyan-50 to-sky-100",
  "from-amber-50 via-orange-50 to-rose-100",
  "from-violet-50 via-fuchsia-50 to-pink-100",
  "from-lime-50 via-emerald-50 to-teal-100",
  "from-sky-50 via-indigo-50 to-violet-100",
  "from-rose-50 via-pink-50 to-orange-100",
];

function Services({ page }: { page: SvcPage }) {
  return (
    <section id="services" aria-labelledby="services-title" className="mesh-warm svc-band scroll-mt-20 bg-white py-10 sm:py-14">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <div className="reveal max-w-2xl">
          <p className="eyebrow text-teal-700">What we build</p>
          <h2 id="services-title" className="mt-3 text-[1.7rem] leading-tight font-bold text-ink sm:text-[2.2rem]">{page.servicesTitle}</h2>
          <p className="mt-3 text-base text-muted sm:text-lg">{page.servicesSub}</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" className="svc-nav" data-scroll-btn="-1" aria-label="Previous services" aria-controls="svc-track"><I.Arrow className="size-5 rotate-180" /></button>
          <button type="button" className="svc-nav" data-scroll-btn="1" aria-label="Next services" aria-controls="svc-track"><I.Arrow className="size-5" /></button>
        </div>
      </div>
      <ul id="svc-track" className="svc-track mt-8" data-scroller tabIndex={0} aria-label={page.servicesTitle}>
        {page.services.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.title} className="svc" style={{ "--glow": acc(i).glow } as React.CSSProperties}>
              <div className={`svc-vis bg-gradient-to-br ${SVC_TINTS[i % SVC_TINTS.length]}`} aria-hidden="true"><Scene k={s.scene} /></div>
              <div className="p-5">
                <div className="flex items-center gap-3">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white ${acc(i).tile}`}><Icon className="size-5" /></span>
                  <h3 className="text-lg font-bold leading-snug text-ink">{s.title}</h3>
                </div>
                <p className="mt-3 text-[0.95rem] text-muted">{s.body}</p>
              </div>
            </li>
          );
        })}
        <li className="svc svc-cta">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">Not sure where to start?</p>
          <h3 className="mt-3 font-display text-2xl font-bold text-white">Tell us what you need. We'll suggest the right approach.</h3>
          <p className="mt-3 text-white/75">Share your requirements and speak directly with the {SITE.shortBrand} team.</p>
          <div className="mt-6 grid gap-3">
            <a href="#enquiry" data-track="cta_click" data-loc="services" className="btn bg-white text-night hover:bg-teal-50">Talk to Our Team <I.Arrow className="size-4" /></a>
            <a href={waLink(`Hi RannLab, I'd like to discuss ${page.name.toLowerCase()} for my business.`)} data-track="whatsapp_click" data-loc="services" className="btn bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15" rel="noopener" target="_blank"><I.WhatsApp className="size-5" /> WhatsApp us</a>
          </div>
        </li>
      </ul>
    </section>
  );
}

function Showcase({ page }: { page: SvcPage }) {
  const sc = page.showcase;
  return (
    <section aria-labelledby="showcase-title" className="band-dark dk dk-why dk-dots py-10 sm:py-14">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <div className="reveal">
          <p className="eyebrow eyebrow-dark">{sc.eyebrow}</p>
          <h2 id="showcase-title" className="mt-3 text-[1.7rem] font-bold leading-tight text-white sm:text-[2.4rem] sm:leading-[1.1]">
            {sc.title[0]} <span className="why-grad">{sc.title[1]}</span>
          </h2>
          <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">{sc.body}</p>
          <ul className="mt-6 grid gap-3">
            {sc.points.map((t, i) => (
              <li key={t} className="flex items-center gap-3 text-white/90">
                <span className={`grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-white ${acc(i).tile}`}><I.Check className="size-4" /></span>{t}
              </li>
            ))}
          </ul>
          <a href="#enquiry" data-track="cta_click" data-loc="showcase" className="btn cta-primary mt-7">Talk to Our Team <I.Arrow /></a>
        </div>
        <div aria-hidden="true">{sc.kind === "devices" ? <DevicesShowcase /> : <SystemShowcase />}</div>
      </div>
    </section>
  );
}

function Process({ page }: { page: SvcPage }) {
  const cols = page.process.length > 5 ? "lg:grid-cols-3" : "lg:grid-cols-5";
  return (
    <section id="process" aria-labelledby="process-title" className="band-dark dk dk-process scroll-mt-20 py-10 sm:py-14">
      <div className="container-x">
        <SectionHead dark id="process-title" eyebrow="How it works" title={page.processTitle} sub="A clear, step-by-step way of working, from the first conversation to launch." />
        <ol className={`relative -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 ${cols}`}>
          {page.process.map((p, i) => (
            <li key={p.title} className={`tilt reveal relative w-[80%] shrink-0 snap-center rounded-2xl bg-night-2 p-6 ring-1 ring-white/10 sm:w-auto`} data-tilt3d style={{ "--glow": acc(i).glow } as React.CSSProperties}>
              <span className={`absolute inset-x-6 top-0 h-1 rounded-b-full bg-gradient-to-r ${acc(i).bar}`} aria-hidden="true" />
              <span className={`pop step-num grid size-12 place-items-center rounded-xl bg-gradient-to-br font-display text-lg font-bold text-white ring-4 ring-night ${acc(i).bar}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
              <p className="mt-2 text-white/75">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Why({ page }: { page: SvcPage }) {
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-20 bg-surface py-10 sm:py-14">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="reveal">
          <p className="eyebrow text-teal-700">Why {SITE.shortBrand}</p>
          <h2 id="why-title" className="mt-3 text-[1.7rem] font-bold leading-tight text-ink sm:text-[2.4rem] sm:leading-[1.1]">
            {page.whyTitle[0]} <span className="text-teal-700">{page.whyTitle[1]}</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{page.whySub}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#enquiry" data-track="cta_click" data-loc="why" className="btn btn-primary">Talk to Our Team <I.Arrow /></a>
            <a href={`tel:${SITE.phoneE164}`} data-track="call_click" data-loc="why" className="btn btn-ghost"><I.Phone /> {SITE.phoneDisplay}</a>
          </div>
        </div>
        <ul className="grid gap-3">
          {page.why.map((w, i) => (
            <li key={w} className="reveal flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_10px_30px_-20px_rgb(15_23_42/0.35)] ring-1 ring-line sm:p-5" style={{ animationDelay: `${i * 70}ms` }}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white ${acc(i).tile}`}><I.Check className="size-5" /></span>
              <p className="font-semibold text-ink-2">{w}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq({ page }: { page: SvcPage }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="b3-host faq-band scroll-mt-20 py-10 sm:py-14">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-[1.7rem] leading-tight font-bold text-ink sm:text-[2.2rem]">{page.faqTitle}</h2>
          <p className="mt-4 text-base text-muted">Straight answers to the questions we hear most often.</p>
          <div className="faq-chat reveal">
            <div className="faq-chat-head">
              <span className="faq-chat-av" aria-hidden="true">R</span>
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block text-sm text-white">RannLab {page.name} team</b>
                <span className="text-xs text-white/80">Talk to us on WhatsApp</span>
              </span>
              <I.WhatsApp className="size-5 text-white" />
            </div>
            <div className="faq-chat-body" aria-hidden="true">
              <p className="chat-msg chat-out" style={{ "--d": 0 } as React.CSSProperties}>{page.faqs[0].q}</p>
              <p className="chat-msg chat-in" style={{ "--d": 1 } as React.CSSProperties}>{page.faqs[0].a}</p>
              <p className="chat-msg chat-out" style={{ "--d": 2 } as React.CSSProperties}>{page.faqs[4].q}</p>
              <span className="chat-typing" style={{ "--d": 3 } as React.CSSProperties}><i /><i /><i /></span>
            </div>
            <div className="faq-chat-foot">
              <WaButton page={page} location="faq" className="flex-1" label="Ask on WhatsApp" />
              <a href={`tel:${SITE.phoneE164}`} data-track="call_click" data-loc="faq" className="btn btn-ghost flex-1"><I.Phone /> Call now</a>
            </div>
          </div>
        </div>
        <div className="min-w-0 space-y-3 lg:mt-4">
          {page.faqs.map((f, i) => (
            <details key={f.q} className="faq-item group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center gap-4">
                <span className="faq-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="flex-1 font-sans text-[1.05rem] font-bold tracking-normal text-ink sm:text-lg">{f.q}</h3>
                <span className="faq-chev" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </summary>
              <p className="faq-answer mt-3 text-muted sm:pl-[3.25rem]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const CTA_NOTES: Record<SvcPage["key"], { t: string; d: string; Icon: (p: { className?: string }) => React.JSX.Element; c: string }[]> = {
  web: [
    { t: "Requirement shared", d: "Discovery call booked", Icon: I.Chat, c: "var(--k4)" },
    { t: "Design approved", d: "Homepage & inner pages", Icon: I.Layout, c: "#7c3aed" },
    { t: "Responsive check passed", d: "Mobile, tablet & desktop", Icon: I.Mobile, c: "#ea580c" },
    { t: "Website live", d: "Forms & analytics connected", Icon: I.Check, c: "#16a34a" },
    { t: "New enquiry", d: "From your contact form", Icon: I.Target, c: "#0284c7" },
  ],
  software: [
    { t: "Requirement shared", d: "Discovery call booked", Icon: I.Chat, c: "var(--k4)" },
    { t: "Scope & milestones", d: "Architecture planned", Icon: I.Layers, c: "#ea580c" },
    { t: "Sprint demo ready", d: "Features in review", Icon: I.Code, c: "#0284c7" },
    { t: "Tests passed", d: "Integration checks done", Icon: I.Check, c: "#16a34a" },
    { t: "Deployed", d: "Handover & documentation", Icon: I.Bolt, c: "#db2777" },
  ],
};

function FinalCta({ page }: { page: SvcPage }) {
  const notes = CTA_NOTES[page.key];
  return (
    <section aria-labelledby="final-title" className="band-dark dk dk-cta cta-band py-10 sm:py-14">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal text-center lg:text-left">
          <p className="eyebrow eyebrow-dark">Let's talk</p>
          <h2 id="final-title" className="mt-3 text-[1.7rem] font-bold leading-tight sm:text-[2.5rem] sm:leading-[1.1]">
            {page.ctaTitle[0]} <span className="why-grad">{page.ctaTitle[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/80 lg:mx-0">{page.ctaSub}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#enquiry" data-track="cta_click" data-loc="final" className="btn cta-primary">Talk to Our Team <I.Arrow /></a>
            <WaButton page={page} location="final" />
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/75 lg:justify-start">
            {page.trust.map((t) => (
              <li key={t} className="flex items-center gap-2"><I.Check className="size-4 text-teal-300" /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="cta-stage" aria-hidden="true">
          <div className="cta-glow" />
          <div className="cta-ripples">{[0, 1, 2, 3].map((k) => <i key={k} style={{ "--k": k } as React.CSSProperties} />)}</div>
          <div className="cta-tilt svc-cta-tilt">
            <div className="cta-phone">
              <div className="cta-screen">
                <span className="cta-notch" />
                <p className="cta-time">9:41</p>
                <p className="cta-date">Your project · today</p>
                <div className="cta-notes">
                  <div className="cta-notes-col">
                    {[...notes].reverse().map((n) => (
                      <div key={n.t} className="cta-note">
                        <span className="cta-note-ic" style={{ background: n.c }}><n.Icon className="size-4" /></span>
                        <span className="min-w-0 flex-1"><b>{n.t}</b><span>{n.d}</span></span>
                        <small>now</small>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="cta-dock"><i><I.Bolt className="size-4" /></i><i><I.Search className="size-4" /></i></div>
                <span className="cta-home" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ page }: { page: SvcPage }) {
  const a = "underline-offset-2 transition-colors hover:text-teal-300 hover:underline";
  return (
    <footer className="border-t border-white/10 bg-night pb-28 pt-12 text-white/75 md:pb-10">
      <div className="container-x grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <img src="/brand/rannlab-logo-light-203.webp" srcSet="/brand/rannlab-logo-light-203.webp 203w, /brand/rannlab-logo-light.webp 405w" sizes="203px" alt={`${SITE.brand}: ${SITE.tagline}`} width={203} height={56} loading="lazy" className="h-14 w-auto" />
          <p className="mt-4 max-w-sm">Websites, web applications, SaaS products and custom software for businesses in Greater Noida, Noida, Delhi NCR and beyond.</p>
        </div>
        <address className="not-italic">
          <p className="font-display font-bold text-white">Contact</p>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-2.5"><I.Phone className="mt-1 size-4 shrink-0 text-teal-300" /><a className={a} href={`tel:${SITE.phoneE164}`} data-track="call_click" data-loc="footer">{SITE.phoneDisplay}</a></li>
            <li className="flex gap-2.5"><I.Mail className="mt-1 size-4 shrink-0 text-teal-300" /><a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-2.5"><I.Pin className="mt-1 size-4 shrink-0 text-teal-300" /><a className={a} href={SITE.mapUrl} rel="noopener" target="_blank">{SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</a></li>
          </ul>
        </address>
        <nav aria-label="Our services">
          <p className="font-display font-bold text-white">Services</p>
          <ul className="mt-4 space-y-2">
            {SVC_PAGES.map((pg) => (
              <li key={pg.key}><a className={a} href={pg.path} aria-current={pg.key === page.key ? "page" : undefined}>{pg.name}</a></li>
            ))}
            <li><a className={a} href={SITE.links.services}>All RannLab services</a></li>
          </ul>
        </nav>
      </div>
      <div className="container-x mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li><a className={a} href={PRIVACY_URL}>Privacy policy</a></li>
          <li><a className={a} href={SITE.legal.terms}>Terms</a></li>
        </ul>
      </div>
    </footer>
  );
}

function MobileBar({ page }: { page: SvcPage }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 gap-2 border-t border-line bg-white/95 p-2 shadow-[0_-6px_24px_rgb(0_0_0/0.08)] backdrop-blur md:hidden">
      <a href={`tel:${SITE.phoneE164}`} data-track="call_click" data-loc="mobile-bar" className="btn btn-outline btn-sm !min-h-11 gap-1.5 !px-2 !py-1.5 text-[0.82rem]"><I.Phone className="size-4" /> Call</a>
      <a href={waLink(`Hi RannLab, I'd like to discuss ${page.name.toLowerCase()} for my business.`)} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="mobile-bar" className="btn btn-wa btn-sm !min-h-11 gap-1.5 !px-2 !py-1.5 text-[0.82rem]"><I.WhatsApp className="size-4" /> WhatsApp</a>
      <a href="#enquiry" data-track="cta_click" data-loc="mobile-bar" className="btn btn-primary btn-sm !min-h-11 gap-1.5 !px-2 !py-1.5 text-[0.82rem]"><I.Chat className="size-4" /> Enquire</a>
    </div>
  );
}

export function ServiceLanding({ page }: { page: SvcPage }) {
  return (
    <div className={page.theme}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero page={page} />
        <Services page={page} />
        <Showcase page={page} />
        <Process page={page} />
        <Why page={page} />
        <Faq page={page} />
        <FinalCta page={page} />
      </main>
      <Footer page={page} />
      <MobileBar page={page} />
      <script
        dangerouslySetInnerHTML={{
          __html:
            `(${enhance.toString()})(${JSON.stringify({ brand: SITE.shortBrand, wa: SITE.whatsappNumber, endpoint: "", platform: page.name, ...TRACKING })});` +
            `(${enhanceSvc.toString()})(${JSON.stringify({ endpoint: "/api/lead", page: page.key === "web" ? "website-development-services" : "custom-software-development", service: page.name })});`,
        }}
      />
    </div>
  );
}
