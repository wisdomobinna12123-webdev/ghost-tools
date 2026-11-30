import { useEffect, useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";

export function QrGenerator() {
  const tool = getTool("qr-generator");
  const toast = useToast();
  const [text, setText] = useState("https://example.com");
  const [size, setSize] = useState(300);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => () => { if (url.startsWith("blob:")) URL.revokeObjectURL(url); }, [url]);

  return (
    <ToolLayout tool={tool}>
      <div className="tool-grid two">
        <div className="panel">
          <label className="field" htmlFor="qr-text">Text or URL
            <textarea id="qr-text" className="textarea" value={text} onChange={(event) => setText(event.target.value)} />
          </label>
          <label className="field" htmlFor="qr-size">Size
            <select id="qr-size" className="input" value={size} onChange={(event) => setSize(Number(event.target.value))}>
              <option value={200}>200px</option>
              <option value={300}>300px</option>
              <option value={500}>500px</option>
            </select>
          </label>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={async () => {
            if (!text.trim()) {
              setError("Enter text or a URL first.");
              toast("Enter text or a URL first.", "error");
              return;
            }
            setBusy(true);
            try {
              const QRCode = (await import("qrcode")).default;
              const data = await QRCode.toDataURL(text, { width: size, margin: 2, errorCorrectionLevel: "M" });
              setUrl(data);
              setError("");
              toast("QR code generated.");
            } catch (caught) {
              const message = caught instanceof Error ? caught.message : "Could not encode that text.";
              setError(message);
              toast(message, "error");
            } finally {
              setBusy(false);
            }
          }}>{busy ? "Generating…" : "Generate"}</button>
          {error ? <p className="error-text" role="alert">{error}</p> : null}
        </div>
        <div className="panel">
          <h2>PNG</h2>
          {url ? <img src={url} alt="Generated QR code" width={size} height={size} /> : <p className="muted">Generate a code to preview it.</p>}
          <button type="button" className="btn btn-ghost" disabled={!url} onClick={() => {
            const link = document.createElement("a");
            link.href = url;
            link.download = "ghost-tools-qr.png";
            link.click();
            toast("Download started.");
          }}>Download PNG</button>
        </div>
      </div>
    </ToolLayout>
  );
}
