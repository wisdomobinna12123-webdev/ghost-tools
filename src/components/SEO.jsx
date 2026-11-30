import { useContext, useEffect } from "react";
import { createContext } from "react";
import { siteOrigin } from "../utils/site.js";

/** @type {import("react").Context<null | { title: string, description: string, canonical: string, jsonLd: unknown[] }>} */
export const HeadContext = createContext(null);

/**
 * @param {{ title: string, description: string, path: string, jsonLd?: unknown[] }} props
 */
export function SEO({ title, description, path, jsonLd = [] }) {
  const collector = useContext(HeadContext);
  const origin = siteOrigin();
  const canonical = origin ? `${origin}${path}` : "";

  if (collector) {
    collector.title = title;
    collector.description = description;
    collector.canonical = canonical || path;
    collector.jsonLd = jsonLd;
  }

  useEffect(() => {
    document.title = title;
    upsertMeta("description", description);
    upsertMeta("keywords", "Ghost Tools, free developer tools, browser tools");
    if (canonical) upsertLink("canonical", canonical);
  }, [title, description, canonical]);

  return null;
}

/** @param {string} name @param {string} content */
function upsertMeta(name, content) {
  let node = document.querySelector(`meta[name="${name}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute("name", name);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

/** @param {string} rel @param {string} href */
function upsertLink(rel, href) {
  let node = document.querySelector(`link[rel="${rel}"]`);
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", rel);
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
}
