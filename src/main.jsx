import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App.jsx";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/tools.css";
import "./styles/responsive.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

const prerendered = root.childNodes.length > 0 && !root.innerHTML.includes("<!--app-html-->");
if (prerendered) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    const registration = await navigator.serviceWorker.register("/sw.js");
    registration.addEventListener("updatefound", () => {
      const worker = registration.installing;
      if (!worker) return;
      worker.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) {
          const banner = document.createElement("div");
          banner.className = "update-banner";
          const label = document.createElement("span");
          label.textContent = "A new version of Ghost Tools is ready.";
          const button = document.createElement("button");
          button.className = "btn btn-primary";
          button.type = "button";
          button.textContent = "Reload";
          button.addEventListener("click", () => window.location.reload());
          banner.append(label, button);
          document.body.prepend(banner);
        }
      });
    });
  });
}
