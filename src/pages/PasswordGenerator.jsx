import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { copyText } from "../utils/clipboard.js";
import { generatePassword } from "../utils/formatters.js";

export function PasswordGenerator() {
  const tool = getTool("password-generator");
  const toast = useToast();
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [current, setCurrent] = useState(/** @type {{ password: string, strength: string } | null} */ (null));
  const [recent, setRecent] = useState(/** @type {string[]} */ ([]));
  const [error, setError] = useState("");

  const generate = () => {
    try {
      const next = generatePassword({ upper, lower, numbers, symbols, length });
      setCurrent(next);
      setRecent((items) => [next.password, ...items].slice(0, 5));
      setError("");
      toast("Password generated.");
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not generate a password.";
      setError(message);
      toast(message, "error");
    }
  };

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="pw-length">Length: {length}
          <input id="pw-length" className="input" type="range" min="8" max="64" value={length} onChange={(event) => setLength(Number(event.target.value))} />
        </label>
        <Toggle label="Uppercase" checked={upper} onChange={setUpper} />
        <Toggle label="Lowercase" checked={lower} onChange={setLower} />
        <Toggle label="Numbers" checked={numbers} onChange={setNumbers} />
        <Toggle label="Symbols" checked={symbols} onChange={setSymbols} />
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={generate}>Generate</button>
          <button type="button" className="btn btn-ghost" disabled={!current} onClick={async () => { try { await copyText(current?.password || ""); toast("Copied successfully."); } catch (error) { toast(error.message, "error"); } }}>Copy</button>
        </div>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        {current ? <p>Result <code>{current.password}</code> <span className={`strength-${current.strength.toLowerCase()}`}>{current.strength}</span></p> : <p className="muted">Generate a password to see it here. It is not saved on this device.</p>}
        <div>
          <h2>Last five</h2>
          {recent.length === 0 ? <p className="muted">No passwords yet this visit.</p> : (
            <div className="password-list">
              {recent.map((password) => <code key={password}>{password}</code>)}
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}

/** @param {{ label: string, checked: boolean, onChange: (value: boolean) => void }} props */
function Toggle({ label, checked, onChange }) {
  return (
    <div className="toggle">
      <span>{label}</span>
      <button type="button" className="btn btn-ghost" aria-pressed={checked} onClick={() => onChange(!checked)}>{checked ? "On" : "Off"}</button>
    </div>
  );
}
