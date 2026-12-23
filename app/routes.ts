import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("shopify-development", "routes/shopify.tsx"),
  route("ecommerce-development", "routes/ecommerce.tsx"),
  route("thank-you", "routes/thank-you.tsx"),
  // Google Ads service landing pages
  route("website-development-services/in", "routes/svc-website.tsx"),
  route("custom-software-development/in", "routes/svc-software.tsx"),
  // Server-side lead intake (signs and forwards leads to RannCX)
  route("api/lead", "routes/api.lead.ts"),
] satisfies RouteConfig;
