/**
 * Google Ads service landing pages (copy from "Google Ads Landing Page Brief –
 * Website Development + Custom Software Development"). Layout lives in
 * app/components/ServiceLanding.tsx; everything that differs per page is here.
 */
import type { SceneKey } from "../components/ServiceScenes";

export type SvcIcon = "layout" | "cart" | "layers" | "refresh" | "target" | "code" | "wrench" | "cloud" | "plug" | "bolt" | "chat" | "mobile";

export type SvcPage = {
  key: "web" | "software";
  /** URL path, no trailing slash */
  path: string;
  theme: string;
  /** Short name used in tracking, WhatsApp text and the CRM "service" field */
  name: string;
  seo: { title: string; description: string; serviceType: string; ogImage: string };
  eyebrow: string;
  /** H1: plain text, then a highlighted ending */
  h1: [string, string];
  intro: string;
  trust: string[];
  services: { icon: SvcIcon; scene: SceneKey; title: string; body: string }[];
  /** 3D showcase section */
  showcase: { kind: "devices" | "system"; eyebrow: string; title: [string, string]; body: string; points: string[] };
  /** Floating badges around the hero form */
  floats: [string, string, string];
  servicesTitle: string;
  servicesSub: string;
  why: string[];
  whyTitle: [string, string];
  whySub: string;
  processTitle: string;
  process: { title: string; body: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  ctaTitle: [string, string];
  ctaSub: string;
  /** Lead form */
  serviceOptions: string[];
  preselect: string;
  descPlaceholder: string;
};

export const BUDGETS = ["Under ₹50,000", "₹50,000–₹1 lakh", "₹1–3 lakh", "₹3–5 lakh", "₹5–10 lakh", "₹10 lakh+", "Not sure yet"];
export const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Just exploring"];

export const SUCCESS_MESSAGE =
  "Thank you for contacting RannLab. Your enquiry has been submitted successfully. Our team will review your details and get in touch.";

export const WEB: SvcPage = {
  key: "web",
  path: "/website-development-services/in",
  theme: "theme-woo",
  name: "Website Development",
  seo: {
    title: "Website Development Company in Greater Noida | RannLab",
    description:
      "Looking for website development in Greater Noida, Noida or Delhi NCR? Talk to RannLab about business websites, WordPress, Shopify and e-commerce development.",
    serviceType: "Website development",
    ogImage: "/og-woocommerce.png",
  },
  eyebrow: "Website development · Greater Noida, Noida & Delhi NCR",
  h1: ["Website Development That Works for Your", "Business"],
  intro:
    "RannLab designs and develops professional business websites, e-commerce stores and custom web applications around your business goals. We help businesses create a clear online presence with responsive, user-friendly digital experiences. Serving Greater Noida, Noida and Delhi NCR.",
  trust: ["Responsive on every device", "SEO-friendly foundations", "Clear process to launch"],
  servicesTitle: "Website development services",
  servicesSub: "From a company website to an online store or a custom web application, built around what your business needs.",
  services: [
    { icon: "layout", scene: "site", title: "Business Website Development", body: "Professional websites for companies, service providers and growing businesses. The focus is on clear messaging, responsive layouts, easy navigation and a structure that helps visitors understand your services." },
    { icon: "cart", scene: "store", title: "E-commerce Website Development", body: "Online stores with product pages, cart and checkout journeys, payment integrations and store-management features suited to your business model." },
    { icon: "layers", scene: "cms", title: "WordPress Website Development", body: "WordPress websites that your team can update without relying on a developer for every content change. Suitable for company websites, service pages, blogs and content-led websites." },
    { icon: "cart", scene: "shopify", title: "Shopify Website Development", body: "Shopify store setup and customization for businesses that want to sell products online, manage a catalogue and maintain their store through Shopify." },
    { icon: "refresh", scene: "redesign", title: "Website Redesign and Optimization", body: "Improvements to an existing website’s structure, usability, mobile experience, page speed and content presentation." },
    { icon: "target", scene: "landing", title: "Landing Page Development", body: "Focused landing pages for advertising campaigns, individual services or specific audiences, with a clear message and a prominent enquiry action." },
    { icon: "code", scene: "webapp", title: "Web Application Development", body: "Interactive browser-based applications, portals and dashboards built around specific workflows, user roles or business requirements." },
  ],
  showcase: {
    kind: "devices",
    eyebrow: "Built for every screen",
    title: ["One website.", "Every device."],
    body: "Responsive layouts for desktop, tablet and mobile, with a clear content structure and SEO-friendly page foundations.",
    points: ["Responsive layouts for desktop, tablet and mobile", "SEO-friendly page foundations", "Forms, analytics and integrations as required", "Tested before launch"],
  },
  floats: ["Free consultation", "Responsive design", "No obligation"],
  whyTitle: ["Why work with", "RannLab?"],
  whySub: "Every website is planned around your goals and your audience, then built, tested and launched with a clear process.",
  why: [
    "Web experiences planned around the business goal and target audience.",
    "Responsive layouts for desktop, tablet and mobile.",
    "A clear content structure and SEO-friendly page foundations.",
    "Relevant integrations based on the project requirements.",
    "A defined process for planning, development, testing and launch.",
  ],
  processTitle: "Our process",
  process: [
    { title: "Discovery", body: "Understand the business, audience, goals and required features." },
    { title: "Planning and design", body: "Confirm the site structure, content needs and visual direction." },
    { title: "Development", body: "Build the approved website and agreed functionality." },
    { title: "Testing", body: "Check responsive behavior, forms, links, performance and key user journeys." },
    { title: "Launch and handover", body: "Publish the website and provide agreed access or handover materials." },
  ],
  faqTitle: "Website development: common questions",
  faqs: [
    { q: "What types of websites do you develop?", a: "RannLab can help with business websites, e-commerce stores, WordPress and Shopify websites, landing pages and custom web applications. The final scope depends on your requirements." },
    { q: "Can you redesign an existing website?", a: "Yes. Share your current website and the changes you need. The team can review the requirements and discuss an appropriate approach." },
    { q: "Will my website work on mobile devices?", a: "The website is built and tested for responsive use across mobile, tablet and desktop screen sizes." },
    { q: "Can you integrate forms or third-party tools?", a: "Integrations such as enquiry forms, analytics, payment services or CRM tools can be discussed during requirements discovery." },
    { q: "How do I discuss my project?", a: "Use the enquiry form on this page or select “Talk to Our Team” to share your requirements." },
  ],
  ctaTitle: ["Planning a new website?", "Let’s talk about it."],
  ctaSub: "Planning a new website or looking to improve an existing one? Tell us what you need and speak directly with the RannLab team.",
  serviceOptions: [
    "Business Website",
    "E-commerce Website",
    "WordPress Website",
    "Shopify Website",
    "Redesign / Optimization",
    "Landing Page",
    "Web Application",
    "Not sure yet",
  ],
  preselect: "Business Website",
  descPlaceholder: "E.g. a new company website, an online store or a redesign of our current site",
};

export const SOFTWARE: SvcPage = {
  key: "software",
  path: "/custom-software-development/in",
  theme: "theme-ecom",
  name: "Custom Software Development",
  seo: {
    title: "Custom Software Development Company | RannLab",
    description:
      "Need custom software development in Greater Noida, Noida or Delhi NCR? Talk to RannLab about custom applications, SaaS products, integrations and automation.",
    serviceType: "Custom software development",
    ogImage: "/og-ecommerce.png",
  },
  eyebrow: "Custom software · Greater Noida, Noida & Delhi NCR",
  h1: ["Software Built Around the Way", "Your Business Works"],
  intro:
    "RannLab develops custom software, web applications, SaaS products and integrations around your workflows, challenges and product goals. If off-the-shelf software does not fit the way your business works, talk with our team about the solution you want to build. Serving Greater Noida, Noida and Delhi NCR.",
  trust: ["Scoped to your workflows", "Integration planning", "Testing before deployment"],
  servicesTitle: "Custom software development services",
  servicesSub: "Software, integrations and automation shaped around how your team and your customers actually work.",
  services: [
    { icon: "wrench", scene: "workflow", title: "Custom Software Development", body: "Software designed around your business processes, users, rules and operational requirements rather than forcing your team to work around a generic product." },
    { icon: "code", scene: "webapp", title: "Web Application Development", body: "Browser-based applications such as customer portals, internal tools, dashboards and workflow systems that users can access through the web." },
    { icon: "cloud", scene: "saas", title: "SaaS Product Development", body: "Software-as-a-Service products designed for online access by multiple customers or organizations, with features and architecture based on the product roadmap." },
    { icon: "plug", scene: "api", title: "API Development and System Integration", body: "APIs and integrations that allow applications, platforms and services to exchange information and work together." },
    { icon: "bolt", scene: "automation", title: "Business Process Automation", body: "Software workflows that reduce repetitive manual steps, connect systems and help teams manage routine business operations more consistently." },
    { icon: "chat", scene: "chat", title: "AI and AI Chatbot Development", body: "AI-enabled features and conversational interfaces for suitable business use cases, subject to data, integration, security and feasibility requirements." },
    { icon: "refresh", scene: "legacy", title: "Legacy Software Modernization", body: "Updates to older applications and systems to improve maintainability, compatibility, performance or readiness for future development." },
    { icon: "mobile", scene: "mobile", title: "Mobile App Development", body: "Mobile applications for business or customer use, with the platform, features and integration needs confirmed during discovery." },
  ],
  showcase: {
    kind: "system",
    eyebrow: "Connected by design",
    title: ["Your apps, data and workflows,", "working together."],
    body: "Custom software, APIs and automation that connect the systems your team already uses, with testing and review before deployment.",
    points: ["Architecture based on your requirements", "API development and system integration", "Automation for routine operations", "Testing and review before deployment"],
  },
  floats: ["Free consultation", "Scoped to your workflows", "No obligation"],
  whyTitle: ["Why work with", "RannLab?"],
  whySub: "Every project is scoped around your workflows and goals, with scope, milestones and handover discussed clearly from the start.",
  why: [
    "Solutions scoped around your workflows and business objectives.",
    "Architecture and technology choices based on project requirements.",
    "Integration planning for relevant existing systems and third-party services.",
    "Testing and review before deployment.",
    "A clear discussion of scope, milestones, dependencies and handover.",
  ],
  processTitle: "Our development process",
  process: [
    { title: "Discovery", body: "Discuss the business problem, users, requirements and constraints." },
    { title: "Solution planning", body: "Define the initial scope, architecture, integrations and milestones." },
    { title: "Design and development", body: "Build the agreed features in planned stages." },
    { title: "Testing and review", body: "Validate functionality, usability, security considerations and integration behavior." },
    { title: "Deployment and handover", body: "Prepare the solution for launch and provide agreed documentation or access." },
    { title: "Ongoing improvements", body: "Discuss maintenance, enhancements or future phases if needed." },
  ],
  faqTitle: "Custom software: common questions",
  faqs: [
    { q: "When should a business consider custom software?", a: "Custom software may be useful when existing tools do not fit your workflows, systems need to be connected, or you need a product with specific features." },
    { q: "Can you connect new software with existing systems?", a: "API development and integrations can be included where the relevant systems provide suitable access and the requirements are confirmed." },
    { q: "Can you help develop a SaaS product?", a: "Yes. The scope can include product features, user roles, integrations and the technical foundations needed for the intended SaaS model." },
    { q: "Can AI or automation be part of the solution?", a: "AI and automation can be explored when they fit the use case, data availability and technical constraints." },
    { q: "How do I discuss a software project?", a: "Use the enquiry form on this page or select “Talk to Our Team” to explain your project and requirements." },
  ],
  ctaTitle: ["Have something to build?", "Let’s plan it together."],
  ctaSub: "Tell us what you want to build, improve or automate. The RannLab team can discuss your requirements and the next steps.",
  serviceOptions: [
    "Custom Software",
    "Web Application",
    "SaaS Product",
    "API & Integration",
    "Process Automation",
    "AI / AI Chatbot",
    "Legacy Modernization",
    "Mobile App",
    "Not sure yet",
  ],
  preselect: "Custom Software",
  descPlaceholder: "E.g. a customer portal, an internal tool or a SaaS product idea",
};

export const SVC_PAGES = [WEB, SOFTWARE];

/** Country codes for the phone field (India first). */
export const DIAL_CODES: [string, string][] = [
  ["91", "India (+91)"],
  ["971", "UAE (+971)"],
  ["1", "USA / Canada (+1)"],
  ["44", "UK (+44)"],
  ["61", "Australia (+61)"],
  ["65", "Singapore (+65)"],
  ["966", "Saudi Arabia (+966)"],
  ["974", "Qatar (+974)"],
  ["968", "Oman (+968)"],
  ["965", "Kuwait (+965)"],
  ["973", "Bahrain (+973)"],
  ["977", "Nepal (+977)"],
  ["880", "Bangladesh (+880)"],
  ["94", "Sri Lanka (+94)"],
  ["49", "Germany (+49)"],
  ["33", "France (+33)"],
  ["31", "Netherlands (+31)"],
  ["353", "Ireland (+353)"],
  ["64", "New Zealand (+64)"],
  ["27", "South Africa (+27)"],
  ["60", "Malaysia (+60)"],
  ["81", "Japan (+81)"],
];
