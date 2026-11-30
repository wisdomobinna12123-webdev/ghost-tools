import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { downloadText } from "../utils/downloads.js";

const EXAMPLE = `{
  "tool": "Ghost Tools",
  "available": 20,
  "local": true,
  "tags": ["json", "format"]
}`;

export function JsonFormatter() {
  const tool = getTool("json-formatter");
  const toast = useToast();
  const [input, setInput] = useState(EXAMPLE);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const parse = () => {
    try {
      const value = JSON.parse(input);
      setError("");
      return value;
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Invalid JSON";
      setError(message);
      setStatus("");
      toast(message, "error");
      return null;
    }
  };

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="json-input">JSON
          <textarea id="json-input" className="textarea" value={input} onChange={(event) => setInput(event.target.value)} spellCheck="false" />
        </label>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={() => { const value = parse(); if (value !== null) { setInput(JSON.stringify(value, null, 2)); setStatus("Formatted."); toast("JSON formatted."); } }}>Format</button>
          <button type="button" className="btn btn-ghost" onClick={() => { const value = parse(); if (value !== null) { setInput(JSON.stringify(value)); setStatus("Minified."); toast("JSON minified."); } }}>Minify</button>
          <button type="button" className="btn btn-ghost" onClick={() => { const value = parse(); if (value !== null) { setStatus("Valid JSON."); toast("JSON is valid."); } }}>Validate</button>
          <button type="button" className="btn btn-ghost" onClick={() => { setInput(EXAMPLE); setError(""); setStatus("Example loaded."); }}>Load Example</button>
          <button type="button" className="btn btn-ghost" onClick={async () => { try { await copyText(input); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy</button>
          <button type="button" className="btn btn-ghost" onClick={() => { downloadText(input, "ghost-tools.json", "application/json"); toast("Download started."); }}>Download JSON</button>
        </div>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        {status && !error ? <p className="success-text">{status}</p> : null}
      </div>
    </ToolLayout>
  );
}
