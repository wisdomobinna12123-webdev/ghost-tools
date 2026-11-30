import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { testRegex } from "../utils/formatters.js";

const PRESETS = {
  Email: String.raw`[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}`,
  URL: String.raw`https?:\/\/[^\s]+`,
  Phone: String.raw`\+?[0-9][0-9()\-\s]{6,}[0-9]`,
  Numbers: String.raw`\d+(?:\.\d+)?`,
};

export function RegexTester() {
  const tool = getTool("regex-tester");
  const toast = useToast();
  const [pattern, setPattern] = useState(PRESETS.Email);
  const [flags, setFlags] = useState({ g: true, i: true, m: false });
  const [text, setText] = useState("Write ada@example.com or walk to https://example.com on line two.\nCall +1 (415) 555-0133.");
  const [result, setResult] = useState(/** @type {null | { count: number, html: string, error: string, skippedEmpty: boolean }} */ (null));

  const flagString = `${flags.g ? "g" : ""}${flags.i ? "i" : ""}${flags.m ? "m" : ""}`;

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="regex">Pattern
          <input id="regex" className="input" value={pattern} onChange={(event) => setPattern(event.target.value)} spellCheck="false" />
        </label>
        <div className="row" role="group" aria-label="Flags">
          {(["g", "i", "m"]).map((flag) => (
            <button key={flag} type="button" className="btn btn-ghost" aria-pressed={flags[flag]} onClick={() => setFlags((current) => ({ ...current, [flag]: !current[flag] }))}>{flag}</button>
          ))}
        </div>
        <div className="row">
          {Object.entries(PRESETS).map(([name, value]) => (
            <button key={name} type="button" className="btn btn-ghost" onClick={() => { setPattern(value); if (name === "Email") setFlags((current) => ({ ...current, i: true })); }}>{name}</button>
          ))}
        </div>
        <label className="field" htmlFor="regex-text">Test string
          <textarea id="regex-text" className="textarea" value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <button type="button" className="btn btn-primary" onClick={() => {
          const next = testRegex(pattern, flagString, text);
          setResult(next);
          toast(next.error ? next.error : `${next.count} match${next.count === 1 ? "" : "es"}.`, next.error ? "error" : "success");
        }}>Test</button>
        {result?.error ? <p className="error-text" role="alert">{result.error}</p> : null}
        {result ? <p>{result.count} {result.count === 1 ? "match" : "matches"}.</p> : null}
        {result?.skippedEmpty ? <p className="hint">Zero-length matches were skipped so the scan could finish.</p> : null}
        <div className="output regex-view" dangerouslySetInnerHTML={{ __html: result?.html || "Run a test to highlight matches." }} />
      </div>
    </ToolLayout>
  );
}
