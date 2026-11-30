import { useMemo, useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { wordStats } from "../utils/formatters.js";

export function WordCounter() {
  const tool = getTool("word-counter");
  const toast = useToast();
  const [text, setText] = useState("");
  const stats = useMemo(() => wordStats(text), [text]);
  const reading = stats.words === 0 ? "0 min" : `${stats.readingMinutes.toFixed(1)} min`;
  const summary = `Words: ${stats.words}\nCharacters: ${stats.characters}\nCharacters without spaces: ${stats.charactersNoSpaces}\nSentences: ${stats.sentences}\nParagraphs: ${stats.paragraphs}\nReading time: ${reading}`;

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="words">Text
          <textarea id="words" className="textarea" value={text} onChange={(event) => setText(event.target.value)} placeholder="Start typing…" />
        </label>
        <div className="metric-grid stats" aria-live="polite">
          <Metric label="Words" value={stats.words} />
          <Metric label="Characters" value={stats.characters} />
          <Metric label="No spaces" value={stats.charactersNoSpaces} />
          <Metric label="Sentences" value={stats.sentences} />
          <Metric label="Paragraphs" value={stats.paragraphs} />
          <Metric label="Reading time" value={reading} />
        </div>
        <div className="row">
          <button type="button" className="btn btn-ghost" onClick={() => setText("")}>Clear</button>
          <button type="button" className="btn btn-primary" onClick={async () => { try { await copyText(summary); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy Stats</button>
        </div>
      </div>
    </ToolLayout>
  );
}

/** @param {{ label: string, value: string | number }} props */
function Metric({ label, value }) {
  return <div className="metric"><b>{value}</b><span>{label}</span></div>;
}
