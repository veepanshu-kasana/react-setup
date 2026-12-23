import { ServiceLanding } from "../components/ServiceLanding";
import { svcMeta } from "../lib/seo-svc";
import { WEB } from "../services/content";

export function meta() {
  return svcMeta(WEB);
}

/** Static landing page: no client-side React; behaviour comes from app/lib/enhance-svc.ts */
export const handle = { hydrate: false };

export default function WebsiteDevelopmentLanding() {
  return <ServiceLanding page={WEB} />;
}
