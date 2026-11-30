export function siteOrigin() {
  const configured = String(import.meta.env.VITE_SITE_URL || "").trim().replace(/\/$/, "");
  if (typeof window !== "undefined" && window.location?.origin) {
    if (!configured || configured.includes("your-domain.com")) return window.location.origin;
  }
  return configured;
}
