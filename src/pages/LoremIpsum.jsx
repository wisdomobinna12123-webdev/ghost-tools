import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { downloadText } from "../utils/downloads.js";
import { loremParagraphs } from "../utils/formatters.js";

export function LoremIpsum() {
  const tool = getTool("lorem-ipsum");
  const toast = useToast();
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="lorem-count">Paragraphs: {count}
          <input id="lorem-count" className="input" type="range" min="1" max="10" value={count} onChange={(event) => setCount(Number(event.target.value))} />
        </label>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={() => { setOutput(loremParagraphs(count)); toast("Paragraphs generated."); }}>Generate</button>
          <button type="button" className="btn btn-ghost" disabled={!output} onClick={async () => { await copyText(output); toast("Copied successfully."); }}>Copy</button>
          <button type="button" className="btn btn-ghost" disabled={!output} onClick={() => { downloadText(output, "lorem.txt"); toast("Download started."); }}>Download TXT</button>
        </div>
        <pre className="output">{output || "Generate paragraphs to fill this panel."}</pre>
      </div>
    </ToolLayout>
  );
}
