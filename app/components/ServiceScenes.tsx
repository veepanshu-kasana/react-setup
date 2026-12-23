import * as I from "./icons";

/**
 * Decorative, CSS-only animated scenes for the Google Ads service landing pages.
 * Every scene is aria-hidden by its container; styles live in app.css ("Service LP scenes").
 */
export type SceneKey =
  | "site" | "store" | "cms" | "shopify" | "redesign" | "landing" | "webapp"
  | "workflow" | "saas" | "api" | "automation" | "chat" | "legacy" | "mobile";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

function Browser({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`xs-browser ${className}`}>
      <div className="xs-bar"><i /><i /><i /><span>{url}</span></div>
      {children}
    </div>
  );
}

const SCENES: Record<SceneKey, () => React.JSX.Element> = {
  site: () => (
    <div className="xs">
      <Browser url="yourcompany.in">
        <div className="xs-site">
          <div className="xs-nav"><b /><s /><s /><s /></div>
          <div className="xs-hero"><div><s className="w-4/5" /><s className="w-3/5" /><em>Contact us</em></div><span /></div>
          <div className="xs-cols">{[0, 1, 2].map((k) => <i key={k} style={d(k)} />)}</div>
        </div>
      </Browser>
      <span className="xs-chip xs-chip-r"><I.Mobile className="size-3.5" /> Responsive</span>
    </div>
  ),
  store: () => (
    <div className="xs">
      <Browser url="yourstore.in">
        <div className="xs-shop">
          {["from-rose-300 to-orange-300", "from-teal-300 to-sky-300", "from-violet-300 to-fuchsia-300", "from-amber-200 to-lime-300"].map((g, n) => (
            <div key={g} className="xs-prod" style={d(n)}><b className={`bg-gradient-to-br ${g}`} /><s /><em>{["₹1,299", "₹849", "₹2,199", "₹599"][n]}</em></div>
          ))}
        </div>
      </Browser>
      <span className="xs-toast"><I.Cart className="size-3.5" /> Added to cart</span>
    </div>
  ),
  shopify: () => (
    <div className="xs">
      <Browser url="yourbrand.myshopify.com" className="xs-green">
        <div className="xs-shop">
          {["from-lime-200 to-emerald-300", "from-amber-200 to-orange-300", "from-sky-200 to-teal-300", "from-pink-200 to-rose-300"].map((g, n) => (
            <div key={g} className="xs-prod" style={d(n)}><b className={`bg-gradient-to-br ${g}`} /><s /><em>{["₹999", "₹1,499", "₹749", "₹2,099"][n]}</em></div>
          ))}
        </div>
      </Browser>
      <span className="xs-toast xs-toast-g"><I.Check className="size-3.5" /> Store theme live</span>
    </div>
  ),
  cms: () => (
    <div className="xs">
      <Browser url="wp-admin · Edit page">
        <div className="xs-cms">
          <aside>{[0, 1, 2, 3, 4].map((k) => <i key={k} />)}</aside>
          <div className="xs-cms-doc">
            <b />
            {[0, 1, 2].map((k) => <span key={k} className="xs-block" style={d(k)}><s /><s className="w-2/3" /></span>)}
          </div>
          <em className="xs-publish">Publish</em>
        </div>
      </Browser>
    </div>
  ),
  redesign: () => (
    <div className="xs xs-split">
      <div className="xs-page xs-old"><b /><s /><s /><s className="w-2/3" /></div>
      <div className="xs-page xs-new"><b /><s /><s className="w-2/3" /><em>Get started</em></div>
      <span className="xs-handle" />
      <span className="xs-tag left-3">Before</span>
      <span className="xs-tag xs-tag-new right-3">After</span>
    </div>
  ),
  legacy: () => (
    <div className="xs xs-split">
      <div className="xs-page xs-old xs-mono"><b /><s /><s /><s className="w-2/3" /></div>
      <div className="xs-page xs-new"><b /><s /><s className="w-2/3" /><em>Dashboard</em></div>
      <span className="xs-handle" />
      <span className="xs-tag left-3">Legacy</span>
      <span className="xs-tag xs-tag-new right-3">Modern</span>
    </div>
  ),
  landing: () => (
    <div className="xs">
      <Browser url="offer.yourbrand.in">
        <div className="xs-lp">
          <s className="w-4/5" /><s className="w-3/5" />
          <em className="xs-cta">Get a free quote</em>
          <i className="xs-cursor" />
        </div>
      </Browser>
      <span className="xs-toast"><I.Target className="size-3.5" /> New enquiry</span>
    </div>
  ),
  webapp: () => (
    <div className="xs">
      <Browser url="app.yourcompany.in">
        <div className="xs-dash">
          <aside>{[0, 1, 2, 3].map((k) => <i key={k} />)}</aside>
          <div>
            <div className="xs-kpis">{["Orders", "Users", "Tasks"].map((t, k) => <span key={t} style={d(k)}><small>{t}</small><b /></span>)}</div>
            <div className="xs-bars">{[45, 70, 55, 85, 62, 92, 74].map((h, k) => <i key={k} style={{ "--h": `${h}%`, "--d": k } as React.CSSProperties} />)}</div>
          </div>
        </div>
      </Browser>
    </div>
  ),
  workflow: () => (
    <div className="xs xs-flow">
      {[["Request", I.Chat], ["Approve", I.Check], ["Process", I.Wrench], ["Report", I.Chart]].map(([t, Icon], k) => {
        const Ic = Icon as (p: { className?: string }) => React.JSX.Element;
        return (
          <div key={t as string} className="xs-node" style={d(k)}><span><Ic className="size-4" /></span><b>{t as string}</b></div>
        );
      })}
      <span className="xs-wire" aria-hidden="true"><i /><i /><i /></span>
    </div>
  ),
  saas: () => (
    <div className="xs xs-stack">
      {["Team A", "Team B", "Team C"].map((t, k) => (
        <div key={t} className="xs-win" style={d(k)}>
          <div className="xs-bar"><i /><i /><i /><span>{t}</span></div>
          <div className="xs-win-body"><s /><s className="w-2/3" /><b /></div>
        </div>
      ))}
    </div>
  ),
  api: () => (
    <div className="xs xs-api">
      <div className="xs-sys"><I.Layout className="size-4" /><b>Your app</b></div>
      <div className="xs-hub"><b>API</b><i /><i /></div>
      <div className="xs-sys"><I.Layers className="size-4" /><b>CRM / ERP</b></div>
      <span className="xs-pkt xs-pkt-1" /><span className="xs-pkt xs-pkt-2" /><span className="xs-pkt xs-pkt-3" /><span className="xs-pkt xs-pkt-4" />
    </div>
  ),
  automation: () => (
    <div className="xs xs-toggles">
      {["Invoice sync", "Approvals", "Daily reports"].map((n, k) => (
        <div key={n} className="xs-tog" style={d(k)}><span>{n}</span><i /></div>
      ))}
    </div>
  ),
  chat: () => (
    <div className="xs xs-chat">
      <p className="xs-msg xs-out" style={d(0)}>Where is my order?</p>
      <p className="xs-msg xs-in" style={d(1)}><I.Bolt className="size-3" /> It ships today. Tracking sent.</p>
      <p className="xs-msg xs-out" style={d(2)}>Thanks!</p>
      <span className="xs-typing" style={d(3)}><i /><i /><i /></span>
    </div>
  ),
  mobile: () => (
    <div className="xs">
      <div className="xs-phone">
        <span className="xs-notch" />
        <div className="xs-app">
          <b />
          {[0, 1, 2].map((k) => <span key={k} className="xs-row" style={d(k)}><i /><s /></span>)}
          <em>Book now</em>
        </div>
      </div>
      <span className="xs-chip xs-chip-l"><I.Check className="size-3.5" /> iOS &amp; Android</span>
    </div>
  ),
};

export function Scene({ k }: { k: SceneKey }) {
  const S = SCENES[k];
  return <S />;
}

/* ---------- Big 3D showcase (one per page) ---------- */

export function DevicesShowcase() {
  return (
    <div className="x3-stage" data-cta3d>
      <div className="x3-glow" />
      <div className="x3-orbit"><i /><i /></div>
      <div className="cta-tilt x3-tilt">
        <div className="x3-laptop">
          <div className="x3-screen">
            <div className="xs-bar"><i /><i /><i /><span>yourbusiness.in</span></div>
            <div className="x3-site">
              <div className="x3-nav"><b /><s /><s /><s /><em /></div>
              <div className="x3-hero"><div><s className="w-4/5" /><s className="w-3/5" /><s className="w-2/5" /><em>Talk to us</em></div><span /></div>
              <div className="x3-cards">{[0, 1, 2, 3].map((k) => <i key={k} style={d(k)} />)}</div>
            </div>
          </div>
          <div className="x3-base" />
        </div>
        <div className="x3-tablet"><div className="x3-mini"><b /><s /><s className="w-2/3" /><i /><i /></div></div>
        <div className="x3-phone"><span className="xs-notch" /><div className="x3-mini"><b /><s /><s className="w-2/3" /><i /><em>Call</em></div></div>
      </div>
      <span className="x3-badge x3-b1"><I.Mobile className="size-4" /> Mobile-first</span>
      <span className="x3-badge x3-b2"><I.Search className="size-4" /> SEO-friendly</span>
      <span className="x3-badge x3-b3"><I.Check className="size-4" /> Tested before launch</span>
    </div>
  );
}

export function SystemShowcase() {
  return (
    <div className="x3-stage" data-cta3d>
      <div className="x3-glow" />
      <div className="x3-orbit"><i /><i /></div>
      <div className="cta-tilt x3-tilt">
        <div className="x3-dashwin">
          <div className="xs-bar"><i /><i /><i /><span>Operations dashboard</span></div>
          <div className="x3-dash">
            <div className="x3-kpi">{["Leads", "Orders", "Tickets"].map((t, k) => <span key={t} style={d(k)}><small>{t}</small><b /></span>)}</div>
            <svg viewBox="0 0 220 70" className="x3-line" aria-hidden="true" focusable="false"><polyline points="0,58 30,46 60,50 90,30 120,36 150,18 180,24 220,8" /></svg>
            <div className="x3-bars">{[40, 65, 50, 80, 58, 90].map((h, k) => <i key={k} style={{ "--h": `${h}%`, "--d": k } as React.CSSProperties} />)}</div>
          </div>
        </div>
        <div className="x3-code">
          <div className="xs-bar"><i /><i /><i /><span>api/orders.ts</span></div>
          <pre><span className="c1">export async function</span> <span className="c2">sync</span>() {"{"}{"\n"}  <span className="c1">const</span> data = <span className="c1">await</span> crm.get();{"\n"}  <span className="c1">return</span> erp.push(data);{"\n"}{"}"}</pre>
        </div>
        <div className="x3-db"><i /><i /><i /><b>DB</b></div>
        <div className="x3-cloud"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 0 0 4.5 12.5 3.5 3.5 0 0 0 6 19z" /></svg><b>Cloud</b></div>
      </div>
      <span className="x3-badge x3-b1"><I.Layers className="size-4" /> Integrations</span>
      <span className="x3-badge x3-b2"><I.Shield className="size-4" /> Tested before deployment</span>
      <span className="x3-badge x3-b3"><I.Bolt className="size-4" /> Automation</span>
    </div>
  );
}
