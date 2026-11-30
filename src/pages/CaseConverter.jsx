import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { toCamelCase, toKebabCase, toSentenceCase, toSnakeCase, toTitleCase } from "../utils/formatters.js";

const actions = [
  ["UPPER CASE", (value) => value.toUpperCase()],
  ["lower case", (value) => value.toLowerCase()],
  ["Title Case", toTitleCase],
  ["camelCase", toCamelCase],
  ["snake_case", toSnakeCase],
  ["kebab-case", toKebabCase],
  ["Sentence case", toSentenceCase],
];

export function CaseConverter() {
  const tool = getTool("case-converter");
  const toast = useToast();
  const [text, setText] = useState("ghost tools folder generator");
  const [result, setResult] = useState("");

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="case-input">Text
          <textarea id="case-input" className="textarea" value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <div className="row">
          {actions.map(([label, convert]) => (
            <button key={label} type="button" className="btn btn-ghost" onClick={() => setResult(convert(text))}>{label}</button>
          ))}
        </div>
        <h2>Result</h2>
        <pre className="output">{result || "Choose a conversion."}</pre>
        <button type="button" className="btn btn-primary" onClick={async () => { try { await copyText(result); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy</button>
      </div>
    </ToolLayout>
  );
}
