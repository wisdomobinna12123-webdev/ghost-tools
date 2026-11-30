import { useMemo, useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { downloadBlob } from "../utils/downloads.js";
import { GHOST_EXAMPLE, flattenTree, parseFolderStructure, structureToZip } from "../utils/folder.js";

export function FolderGenerator() {
  const tool = getTool("folder-generator");
  const toast = useToast();
  const [input, setInput] = useState(GHOST_EXAMPLE);
  const [busy, setBusy] = useState(false);

  const parsed = useMemo(() => {
    try {
      return { nodes: parseFolderStructure(input), error: "" };
    } catch (error) {
      return { nodes: [], error: error instanceof Error ? error.message : "Could not read that structure." };
    }
  }, [input]);

  return (
    <ToolLayout tool={tool}>
      <div className="tool-grid two">
        <div className="panel">
          <label className="field" htmlFor="folder-input">Folder structure
            <textarea id="folder-input" className="textarea" value={input} onChange={(event) => setInput(event.target.value)} spellCheck="false" />
          </label>
          <div className="row">
            <button type="button" className="btn btn-ghost" onClick={() => setInput(GHOST_EXAMPLE)}>Load Ghost Tools Example</button>
            <button type="button" className="btn btn-ghost" onClick={() => setInput("")}>Clear</button>
            <button type="button" className="btn btn-ghost" onClick={async () => { try { await copyText(input); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy Structure</button>
            <button type="button" className="btn btn-primary" disabled={busy || !parsed.nodes.length} onClick={async () => {
              setBusy(true);
              try {
                const blob = await structureToZip(parsed.nodes);
                downloadBlob(blob, "ghost-struct.zip");
                toast("Download started.");
              } catch (error) {
                toast(error instanceof Error ? error.message : "Could not build the ZIP.", "error");
              } finally {
                setBusy(false);
              }
            }}>{busy ? "Building ZIP…" : "Download ZIP"}</button>
          </div>
          {parsed.error ? <p className="error-text" role="alert">{parsed.error}</p> : <p className="success-text">Structure looks readable. Preview it before downloading.</p>}
        </div>
        <div className="panel">
          <h2>Tree preview</h2>
          {parsed.nodes.length === 0 ? <p className="muted">Nothing to preview yet.</p> : <Tree nodes={parsed.nodes} />}
          {parsed.nodes.length > 0 ? <pre className="output">{flattenTree(parsed.nodes).join("\n")}</pre> : null}
        </div>
      </div>
    </ToolLayout>
  );
}

/** @param {{ nodes: { name: string, type: string, children: any[] }[], prefix?: string }} props */
function Tree({ nodes, prefix = "" }) {
  return (
    <ul className="tree">
      {nodes.map((node) => {
        const path = prefix ? `${prefix}/${node.name}` : node.name;
        return (
          <li key={path}>
            {node.name}{node.type === "dir" ? "/" : ""}
            {node.children?.length ? <Tree nodes={node.children} prefix={path} /> : null}
          </li>
        );
      })}
    </ul>
  );
}
