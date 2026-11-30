import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { App } from "./App.jsx";
import { HeadContext } from "./components/SEO.jsx";

/** @param {string} url */
export function render(url) {
  const head = { title: "Ghost Tools", description: "", canonical: url, jsonLd: /** @type {unknown[]} */ ([]) };
  const html = renderToString(
    <HeadContext.Provider value={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext.Provider>,
  );
  return { html, head };
}
