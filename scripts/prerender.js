import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { tools } from "../src/data/tools.js";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const template = fs.readFileSync(path.join(root, "dist/index.html"), "utf8");
const serverEntry = path.join(root, "dist-server/entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);

const routes = ["/", ...tools.map((tool) => `/tool/${tool.slug}`)];
const origin = (process.env.VITE_SITE_URL || "https://ghosttools-101.vercel.app").replace(/\/$/, "");

function escape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

for (const route of routes) {
  const { html, head } = render(route);
  const canonical = `${origin}${route === "/" ? "/" : route}`;
  const image = `${origin}/og.png`;
  const jsonLd = (head.jsonLd || [])
    .map((entry) => `<script type="application/ld+json">${JSON.stringify(entry).replace(/</g, "\\u003c")}</script>`)
    .join("");
  const tags = [
    `<title>${escape(head.title || "Ghost Tools")}</title>`,
    `<meta name="description" content="${escape(head.description || "")}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${escape(head.title || "Ghost Tools")}" />`,
    `<meta property="og:description" content="${escape(head.description || "")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:site_name" content="Ghost Tools" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(head.title || "Ghost Tools")}" />`,
    `<meta name="twitter:description" content="${escape(head.description || "")}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    jsonLd,
  ].join("\n");
  let page = template.replace("<!--app-html-->", html);
  page = page.replace(/<title>[\s\S]*?<\/title>/, "");
  page = page.replace(/<meta name="description"[^>]*>/, "");
  page = page.replace("</head>", `${tags}\n</head>`);
  const target = route === "/" ? path.join(root, "dist/index.html") : path.join(root, "dist", route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, page);
  if (!page.includes("<h1")) {
    throw new Error(`Prerender for ${route} did not include an H1.`);
  }
}

fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages.`);

// --- SERVICE WORKER: Skip on Acode / low RAM ---
// Set SKIP_SW=1 to skip, or it will auto-skip if it crashes
if (process.env.SKIP_SW !== "1") {
  try {
    const { generateSW } = await import("workbox-build");
    await generateSW({
      globDirectory: path.join(root, "dist"),
      globPatterns: ["**/*.{js,css,html,svg,png,webmanifest,txt,xml,woff,woff2}"],
      swDest: path.join(root, "dist/sw.js"),
      navigateFallback: "/index.html",
      navigateFallbackDenylist: [/^\/robots\.txt$/, /^\/sitemap\.xml$/, /^\/llms/],
      clientsClaim: true,
      skipWaiting: false,
    });
    console.log("Service worker generated.");
  } catch (err) {
    console.log("⚠️ Skipped Service Worker (low RAM / Acode):", err.message);
    console.log("Build continues - your pages are already prerendered.");
  }
} else {
  console.log("Skipped Service Worker (SKIP_SW=1)");
}