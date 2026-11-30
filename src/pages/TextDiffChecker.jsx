import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { diffLines } from "../utils/formatters.js";

export function TextDiffChecker() {
  const tool = getTool("text-diff");
  const toast = useToast();
  const [a, setA] = useState("alpha\nbeta\nbeta\ngamma");
  const [b, setB] = useState("alpha\nbeta\ndelta");
  const [parts, setParts] = useState(/** @type {{ kind: string, text: string }[]} */ ([]));
  const [changed, setChanged] = useState(/** @type {number | null} */ (null));
  const [error, setError] = useState("");

  return (
    <ToolLayout tool={tool}>
      <div className="tool-grid two">
        <label className="field" htmlFor="diff-a">Text A
          <textarea id="diff-a" className="textarea" value={a} onChange={(event) => setA(event.target.value)} />
        </label>
        <label className="field" htmlFor="diff-b">Text B
          <textarea id="diff-b" className="textarea" value={b} onChange={(event) => setB(event.target.value)} />
        </label>
      </div>
      <div className="panel">
        <button type="button" className="btn btn-primary" onClick={() => {
          try {
            const result = diffLines(a, b);
            setParts(result.parts);
            setChanged(result.changed);
            setError("");
            toast("Comparison ready.");
          } catch (caught) {
            const message = caught instanceof Error ? caught.message : "Could not compare.";
            setError(message);
            toast(message, "error");
          }
        }}>Compare</button>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        {changed !== null ? <p>{changed} changed {changed === 1 ? "line" : "lines"}.</p> : <p className="muted">Compare two texts to highlight differences.</p>}
        <div className="output" aria-live="polite">
          {parts.map((part, index) => (
            <div key={`${part.kind}-${index}`} className={`diff-row diff-${part.kind === "del" ? "del" : part.kind === "add" ? "add" : "same"}`}>
              <span>{part.kind === "del" ? "Removed" : part.kind === "add" ? "Added" : "Same"}</span>
              <span>{part.text || " "}</span>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
}
