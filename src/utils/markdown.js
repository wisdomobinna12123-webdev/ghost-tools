import { escapeHtml } from "./formatters.js";

/** @param {string} source */
export async function renderMarkdown(source) {
  const [{ marked }, purifyModule] = await Promise.all([import("marked"), import("dompurify")]);
  const parsed = marked.parse(source, { async: false, gfm: true, breaks: true });
  const html = typeof parsed === "string" ? parsed : "";
  const candidate = purifyModule.default;
  const purify =
    candidate && typeof candidate.sanitize === "function"
      ? candidate
      : typeof window !== "undefined" && typeof candidate === "function"
        ? candidate(window)
        : null;
  if (!purify) return escapeHtml(source).replace(/\n/g, "<br>");
  return purify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ["script", "iframe", "object", "embed", "form", "link", "meta", "style"],
    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "style"],
  });
}
