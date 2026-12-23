import { ServiceLanding } from "../components/ServiceLanding";
import { svcMeta } from "../lib/seo-svc";
import { SOFTWARE } from "../services/content";

export function meta() {
  return svcMeta(SOFTWARE);
}

/** Static landing page: no client-side React; behaviour comes from app/lib/enhance-svc.ts */
export const handle = { hydrate: false };

export default function CustomSoftwareLanding() {
  return <ServiceLanding page={SOFTWARE} />;
}
