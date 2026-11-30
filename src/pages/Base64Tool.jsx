import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { decodeBase64Utf8, encodeBase64Utf8 } from "../utils/formatters.js";

export function Base64Tool() {
  const tool = getTool("base64");
  const toast = useToast();
  const [input, setInput] = useState("Ghost Tools");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="b64">Text
          <textarea id="b64" className="textarea" value={input} onChange={(event) => setInput(event.target.value)} />
        </label>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={() => { setOutput(encodeBase64Utf8(input)); setError(""); toast("Encoded."); }}>Encode</button>
          <button type="button" className="btn btn-ghost" onClick={() => {
            try {
              setOutput(decodeBase64Utf8(input));
              setError("");
              toast("Decoded.");
            } catch (caught) {
              const message = caught instanceof Error ? caught.message : "Could not decode.";
              setError(message);
              toast(message, "error");
            }
          }}>Decode</button>
          <button type="button" className="btn btn-ghost" onClick={async () => { try { await copyText(output); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy</button>
          <button type="button" className="btn btn-ghost" onClick={() => { setInput(""); setOutput(""); setError(""); }}>Clear</button>
        </div>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        <pre className="output">{output || "Encoded or decoded text appears here."}</pre>
      </div>
    </ToolLayout>
  );
}
