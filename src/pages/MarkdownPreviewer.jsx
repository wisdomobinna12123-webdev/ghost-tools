import { useEffect, useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { renderMarkdown } from "../utils/markdown.js";

const EXAMPLE = `# Ghost Tools\n\n## Local markdown\n\nThis preview supports **bold**, *italic*, lists, and \`inline code\`.\n\n- Format JSON\n- Build a folder ZIP\n- Compress an image\n`;

export function MarkdownPreviewer() {
  const tool = getTool("markdown-previewer");
  const toast = useToast();
  const [source, setSource] = useState(EXAMPLE);
  const [html, setHtml] = useState("");

  useEffect(() => {
    let cancel = false;
    renderMarkdown(source).then((next) => {
      if (!cancel) setHtml(next);
    }).catch(() => {
      if (!cancel) setHtml("");
    });
    return () => { cancel = true; };
  }, [source]);

  return (
    <ToolLayout tool={tool}>
      <div className="tool-grid two">
        <div className="panel">
          <label className="field" htmlFor="md">Markdown
            <textarea id="md" className="textarea" value={source} onChange={(event) => setSource(event.target.value)} />
          </label>
          <div className="row">
            <button type="button" className="btn btn-ghost" onClick={() => setSource(EXAMPLE)}>Load Example</button>
            <button type="button" className="btn btn-primary" onClick={async () => { await copyText(html); toast("Copied HTML."); }}>Copy HTML</button>
          </div>
        </div>
        <div className="panel">
          <h2>Preview</h2>
          <div className="output rich" dangerouslySetInnerHTML={{ __html: html || "<p>Nothing to preview.</p>" }} />
        </div>
      </div>
    </ToolLayout>
  );
}
