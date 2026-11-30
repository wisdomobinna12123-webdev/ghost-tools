import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { reverseCharacters, reverseLines, reverseWords } from "../utils/formatters.js";

export function TextReverser() {
  const tool = getTool("text-reverser");
  const toast = useToast();
  const [text, setText] = useState("Ghost Tools\nOne line, then another");
  const [result, setResult] = useState("");

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="reverse">Text
          <textarea id="reverse" className="textarea" value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={() => setResult(reverseCharacters(text))}>Reverse All Characters</button>
          <button type="button" className="btn btn-ghost" onClick={() => setResult(reverseWords(text))}>Reverse Words Order</button>
          <button type="button" className="btn btn-ghost" onClick={() => setResult(reverseLines(text))}>Reverse Lines Order</button>
          <button type="button" className="btn btn-ghost" onClick={async () => { await copyText(result); toast("Copied successfully."); }}>Copy</button>
        </div>
        <h2>Result</h2>
        <pre className="output">{result || "Choose a reverse action."}</pre>
      </div>
    </ToolLayout>
  );
}
