import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { createUuid } from "../utils/formatters.js";

export function UuidGenerator() {
  const tool = getTool("uuid-generator");
  const toast = useToast();
  const [ids, setIds] = useState(/** @type {string[]} */ ([]));

  const make = (count) => {
    setIds(Array.from({ length: count }, () => createUuid()));
    toast(count === 1 ? "UUID generated." : "10 UUIDs generated.");
  };

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={() => make(1)}>Generate 1</button>
          <button type="button" className="btn btn-ghost" onClick={() => make(10)}>Generate 10</button>
          <button type="button" className="btn btn-ghost" disabled={!ids.length} onClick={async () => { await copyText(ids.join("\n")); toast("Copied all."); }}>Copy All</button>
        </div>
        {ids.length === 0 ? <p className="muted">Generated IDs will be listed here.</p> : (
          <ul className="password-list">
            {ids.map((id) => (
              <li key={id} className="row">
                <code>{id}</code>
                <button type="button" className="btn btn-ghost" onClick={async () => { await copyText(id); toast("Copied."); }}>Copy</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ToolLayout>
  );
}
