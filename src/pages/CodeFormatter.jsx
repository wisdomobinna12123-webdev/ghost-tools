import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { downloadText } from "../utils/downloads.js";
import { formatSource } from "../utils/formatters.js";

const EXAMPLES = {
  javascript: "function greet(name){return 'Hello '+name}",
  css: ".card{margin:0;color:#111;display:flex;}",
  html: "<main><h1>Ghost Tools</h1><p>Local tools.</p></main>",
  json: '{"ok":true,"tools":20}',
};

export function CodeFormatter() {
  const tool = getTool("code-formatter");
  const toast = useToast();
  const [language, setLanguage] = useState(/** @type {"javascript" | "css" | "html" | "json"} */ ("javascript"));
  const [input, setInput] = useState(EXAMPLES.javascript);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="code-lang">Language
          <select id="code-lang" className="input" value={language} onChange={(event) => setLanguage(/** @type {typeof language} */ (event.target.value))}>
            <option value="javascript">JavaScript</option>
            <option value="css">CSS</option>
            <option value="html">HTML</option>
            <option value="json">JSON</option>
          </select>
        </label>
        <label className="field" htmlFor="code-input">Code
          <textarea id="code-input" className="textarea" value={input} onChange={(event) => setInput(event.target.value)} spellCheck="false" />
        </label>
        <div className="row">
          <button type="button" className="btn btn-primary" disabled={busy} onClick={async () => {
            setBusy(true);
            try {
              const next = await formatSource(language, input);
              setInput(next);
              setError("");
              toast("Formatted.");
            } catch (caught) {
              const message = caught instanceof Error ? caught.message : "Could not format that code.";
              setError(message);
              toast(message, "error");
            } finally {
              setBusy(false);
            }
          }}>{busy ? "Formatting…" : "Format"}</button>
          <button type="button" className="btn btn-ghost" onClick={() => { setInput(""); setError(""); }}>Clear</button>
          <button type="button" className="btn btn-ghost" onClick={() => { setInput(EXAMPLES[language]); setError(""); }}>Load Example</button>
          <button type="button" className="btn btn-ghost" onClick={async () => { try { await copyText(input); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy</button>
          <button type="button" className="btn btn-ghost" onClick={() => { const ext = language === "javascript" ? "js" : language; downloadText(input, `formatted.${ext}`); toast("Download started."); }}>Download</button>
        </div>
        {error ? <p className="error-text" role="alert">{error}</p> : <p className="hint">JavaScript, CSS, and HTML are formatted by Prettier. JSON is parsed, not merely indented.</p>}
      </div>
    </ToolLayout>
  );
}
