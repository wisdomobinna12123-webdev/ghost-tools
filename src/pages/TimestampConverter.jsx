import { useEffect, useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { dateInputToTimestamp, timestampToDate } from "../utils/formatters.js";

export function TimestampConverter() {
  const tool = getTool("timestamp-converter");
  const toast = useToast();
  const [now, setNow] = useState(/** @type {number | null} */ (null));
  const [stamp, setStamp] = useState("");
  const [localValue, setLocalValue] = useState("");
  const [dateText, setDateText] = useState("");
  const [unixText, setUnixText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const tick = () => setNow(Math.floor(Date.now() / 1000));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <p>Current Unix timestamp: <strong>{now ?? "…"}</strong></p>
        <p className="hint">Unix time counts seconds since 1970-01-01 00:00:00 UTC. The dates below are formatted in your local timezone.</p>
        <label className="field" htmlFor="unix">Unix timestamp
          <input id="unix" className="input" inputMode="numeric" value={stamp} onChange={(event) => setStamp(event.target.value)} placeholder="1700000000" />
        </label>
        <button type="button" className="btn btn-primary" onClick={() => {
          try {
            const date = timestampToDate(stamp);
            setDateText(`${date.toLocaleString()} (local) · ${date.toISOString()} (UTC)`);
            setError("");
            toast("Converted to a date.");
          } catch (caught) {
            const message = caught instanceof Error ? caught.message : "Invalid timestamp.";
            setError(message);
            toast(message, "error");
          }
        }}>Timestamp to date</button>
        {dateText ? <p className="output">{dateText}</p> : null}
        <label className="field" htmlFor="when">Local date and time
          <input id="when" className="input" type="datetime-local" value={localValue} onChange={(event) => setLocalValue(event.target.value)} />
        </label>
        <button type="button" className="btn btn-ghost" onClick={() => {
          try {
            const unix = dateInputToTimestamp(localValue);
            setUnixText(String(unix));
            setError("");
            toast("Converted to Unix time.");
          } catch (caught) {
            const message = caught instanceof Error ? caught.message : "Invalid date.";
            setError(message);
            toast(message, "error");
          }
        }}>Date to timestamp</button>
        {unixText ? <p className="output">{unixText} seconds</p> : null}
        {error ? <p className="error-text" role="alert">{error}</p> : null}
      </div>
    </ToolLayout>
  );
}
