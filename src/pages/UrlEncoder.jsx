import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { decodeUrlComponent, encodeUrlComponent, parseQuery } from "../utils/formatters.js";

export function UrlEncoder() {
  const tool = getTool("url-encoder");
  const toast = useToast();
  const [input, setInput] = useState("https://example.com/search?q=ghost%20tools&empty=");
  const [output, setOutput] = useState("");
  const [rows, setRows] = useState(/** @type {{ key: string, value: string }[]} */ ([]));
  const [error, setError] = useState("");

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="url-input">Text or URL
          <textarea id="url-input" className="textarea" value={input} onChange={(event) => setInput(event.target.value)} />
        </label>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={() => { setOutput(encodeUrlComponent(input)); setError(""); toast("Encoded."); }}>Encode</button>
          <button type="button" className="btn btn-ghost" onClick={() => {
            try { setOutput(decodeUrlComponent(input)); setError(""); toast("Decoded."); }
            catch (caught) { const message = caught instanceof Error ? caught.message : "Could not decode."; setError(message); toast(message, "error"); }
          }}>Decode</button>
          <button type="button" className="btn btn-ghost" onClick={() => {
            try { setRows(parseQuery(input)); setError(""); toast(parseQuery(input).length ? "Query parsed." : "No query parameters found.", parseQuery(input).length ? "success" : "warning"); }
            catch (caught) { const message = caught instanceof Error ? caught.message : "Could not parse."; setError(message); toast(message, "error"); }
          }}>Parse query</button>
          <button type="button" className="btn btn-ghost" onClick={async () => { await copyText(output); toast("Copied successfully."); }}>Copy</button>
        </div>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        <pre className="output">{output || "Encoded or decoded text appears here."}</pre>
        {rows.length > 0 ? (
          <div className="output">
            {rows.map((row, index) => <div key={`${row.key}-${index}`}><strong>{row.key || "(empty name)"}</strong>: {row.value || "(empty value)"}</div>)}
          </div>
        ) : null}
      </div>
    </ToolLayout>
  );
}
