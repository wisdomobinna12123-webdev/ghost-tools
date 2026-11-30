import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { calculateAge } from "../utils/formatters.js";

export function AgeCalculator() {
  const tool = getTool("age-calculator");
  const toast = useToast();
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(/** @type {null | { years: number, months: number, days: number, totalDays: number, next: Date, daysUntil: number }} */ (null));

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="dob">Date of birth
          <input id="dob" className="input" type="date" value={dob} onChange={(event) => setDob(event.target.value)} />
        </label>
        <button type="button" className="btn btn-primary" onClick={() => {
          try {
            const next = calculateAge(dob);
            setResult(next);
            setError("");
            toast("Age calculated.");
          } catch (caught) {
            const message = caught instanceof Error ? caught.message : "Invalid date.";
            setResult(null);
            setError(message);
            toast(message, "error");
          }
        }}>Calculate</button>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        {result ? (
          <div className="metric-grid">
            <div className="metric"><b>{result.years}</b><span>Years</span></div>
            <div className="metric"><b>{result.months}</b><span>Months</span></div>
            <div className="metric"><b>{result.days}</b><span>Days</span></div>
            <div className="metric"><b>{result.totalDays}</b><span>Total days lived</span></div>
            <div className="metric"><b>{result.next.toLocaleDateString()}</b><span>Next birthday{result.daysUntil === 0 ? " (today)" : ` in ${result.daysUntil} days`}</span></div>
          </div>
        ) : <p className="muted">Enter a date of birth to calculate.</p>}
      </div>
    </ToolLayout>
  );
}
