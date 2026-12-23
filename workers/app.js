// Cloudflare Workers entry: serves the React Router SSR build.
// Static assets and prerendered pages are served directly from build/client
// (see "assets" in wrangler.jsonc); everything else (e.g. POST /api/lead) lands here.
import { env, waitUntil } from "cloudflare:workers";
import { createRequestHandler } from "react-router";
import * as build from "../build/server/index.js";

// Used by app/lib/lead-email.ts. Sends after the response, so the form is never slowed down.
globalThis.sendLeadEmail = (message) => {
  waitUntil(
    env.EMAIL.send(message).then(
      ({ messageId }) => console.log("[lead] email sent", messageId),
      (err) => console.error("[lead] email failed", err.code, err.message),
    ),
  );
};

const handler = createRequestHandler(build, "production");

export default {
  async fetch(request) {
    return handler(request);
  },
};
