import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { hexToRgb, rgbToHsl } from "../utils/formatters.js";
import { parseHexColor } from "../utils/validation.js";

const PRESETS = ["#2b60ff", "#7c3aed", "#0b1220", "#22c55e", "#f59e0b", "#edeef2"];

export function ColorPicker() {
  const tool = getTool("color-picker");
  const toast = useToast();
  const [hex, setHex] = useState("#2b60ff");
  const [draft, setDraft] = useState("#2b60ff");
  const [error, setError] = useState("");
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const rgbText = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslText = `hsl(${hsl.h} ${hsl.s}% ${hsl.l}%)`;

  const apply = (value) => {
    const next = parseHexColor(value);
    if (!next) {
      setError("Enter a 3-digit or 6-digit HEX color.");
      toast("Invalid color.", "error");
      return;
    }
    setHex(next);
    setDraft(next);
    setError("");
  };

  return (
    <ToolLayout tool={tool}>
      <div className="tool-grid two">
        <div className="panel">
          <label className="field" htmlFor="color-native">Color
            <input id="color-native" className="input" type="color" value={hex} onChange={(event) => { setHex(event.target.value.toLowerCase()); setDraft(event.target.value.toLowerCase()); setError(""); }} />
          </label>
          <label className="field" htmlFor="color-hex">HEX
            <input id="color-hex" className="input" value={draft} onChange={(event) => setDraft(event.target.value)} onBlur={() => apply(draft)} />
          </label>
          <div className="swatches" aria-label="Preset colors">
            {PRESETS.map((preset) => (
              <button key={preset} type="button" className="swatch" style={{ background: preset }} aria-label={`Use ${preset}`} onClick={() => apply(preset)} />
            ))}
          </div>
          {error ? <p className="error-text" role="alert">{error}</p> : null}
        </div>
        <div className="panel">
          <div className="color-chip" style={{ background: hex }} />
          <p>HEX <code>{hex}</code></p>
          <p>RGB <code>{rgbText}</code></p>
          <p>HSL <code>{hslText}</code></p>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={async () => { await copyText(hex); toast("Copied HEX."); }}>Copy HEX</button>
            <button type="button" className="btn btn-ghost" onClick={async () => { await copyText(rgbText); toast("Copied RGB."); }}>Copy RGB</button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
