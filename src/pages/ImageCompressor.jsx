import { useEffect, useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { downloadBlob } from "../utils/downloads.js";
import { formatBytes } from "../utils/formatters.js";
import { isProbablyImageMime } from "../utils/validation.js";

export function ImageCompressor() {
  const tool = getTool("image-compressor");
  const toast = useToast();
  const [originalUrl, setOriginalUrl] = useState("");
  const [compressedUrl, setCompressedUrl] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [blob, setBlob] = useState(/** @type {Blob | null} */ (null));
  const [quality, setQuality] = useState(0.7);
  const [error, setError] = useState("");
  const [file, setFile] = useState(/** @type {File | null} */ (null));
  const [busy, setBusy] = useState(false);

  useEffect(() => () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (compressedUrl) URL.revokeObjectURL(compressedUrl);
  }, [originalUrl, compressedUrl]);

  const compress = async (nextFile, nextQuality) => {
    setBusy(true);
    try {
      const bitmap = await createImageBitmap(nextFile);
      const scale = Math.min(1, 1200 / bitmap.width);
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("This browser could not open a canvas.");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);
      bitmap.close();
      const nextBlob = await new Promise((resolve, reject) => {
        canvas.toBlob((value) => value ? resolve(value) : reject(new Error("Compression failed.")), "image/jpeg", nextQuality);
      });
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
      setBlob(nextBlob);
      setCompressedSize(nextBlob.size);
      setCompressedUrl(URL.createObjectURL(nextBlob));
      setError("");
      toast(nextBlob.size < nextFile.size ? "Compressed." : "Compression finished. The new file is not smaller.");
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not compress that image.";
      setError(message);
      toast(message, "error");
    } finally {
      setBusy(false);
    }
  };

  const saved = originalSize > 0 && compressedSize > 0 && compressedSize < originalSize
    ? Math.round((1 - compressedSize / originalSize) * 100)
    : null;

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="image-file">Image file
          <input id="image-file" className="input" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp" onChange={(event) => {
            const next = event.target.files?.[0];
            if (!next) return;
            if (!isProbablyImageMime(next.type)) {
              setError("Use a PNG, JPEG, WebP, GIF, or BMP file.");
              toast("Unsupported image format.", "error");
              return;
            }
            if (originalUrl) URL.revokeObjectURL(originalUrl);
            setFile(next);
            setOriginalSize(next.size);
            setOriginalUrl(URL.createObjectURL(next));
            setError("");
            compress(next, quality);
          }} />
        </label>
        <label className="field" htmlFor="quality">Quality: {quality.toFixed(2)}
          <input id="quality" className="input" type="range" min="0.4" max="0.95" step="0.05" value={quality} onChange={(event) => {
            const next = Number(event.target.value);
            setQuality(next);
            if (file) compress(file, next);
          }} />
        </label>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        <div className="tool-grid two">
          <div>
            <h2>Original</h2>
            {originalUrl ? <img className="preview-img" src={originalUrl} alt="Original upload" /> : <p className="muted">Choose an image.</p>}
            <p>Original size: {originalSize ? formatBytes(originalSize) : "—"}</p>
          </div>
          <div>
            <h2>Compressed</h2>
            {compressedUrl ? <img className="preview-img" src={compressedUrl} alt="Compressed preview" /> : <p className="muted">{busy ? "Compressing…" : "The compressed preview appears here."}</p>}
            <p>Compressed size: {compressedSize ? formatBytes(compressedSize) : "—"}</p>
            <p>{saved === null ? "No size saving to report." : `${saved}% saved.`}</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary" disabled={!blob} onClick={() => { if (blob) { downloadBlob(blob, "ghost-tools-compressed.jpg"); toast("Download started."); } }}>Download</button>
      </div>
    </ToolLayout>
  );
}
