import fs from "node:fs";
import path from "node:path";
import { tools } from "../src/data/tools.js";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const origin = (process.env.VITE_SITE_URL || "https://ghosttools-101.vercel.app").replace(/\/$/, "");
const paths = ["/", ...tools.map((tool) => `/tool/${tool.slug}`)];
const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map((item) => `  <url><loc>${origin}${item}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

const targets = [path.join(root, "public/sitemap.xml")];
if (fs.existsSync(path.join(root, "dist"))) targets.push(path.join(root, "dist/sitemap.xml"));
for (const target of targets) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, body);
}

const robots = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
fs.writeFileSync(path.join(root, "public/robots.txt"), robots);
if (fs.existsSync(path.join(root, "dist"))) fs.writeFileSync(path.join(root, "dist/robots.txt"), robots);
console.log(`Sitemap written for ${origin}`);
