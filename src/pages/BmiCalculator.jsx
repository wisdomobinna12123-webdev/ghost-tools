import { useState } from "react";
import { getTool } from "../data/tools.js";
import { ToolLayout } from "../components/ToolLayout.jsx";
import { useToast } from "../components/Toast.jsx";
import { calculateBmi } from "../utils/formatters.js";

export function BmiCalculator() {
  const tool = getTool("bmi-calculator");
  const toast = useToast();
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("72");
  const [error, setError] = useState("");
  const [result, setResult] = useState(/** @type {null | { bmi: number, category: string, min: number, max: number }} */ (null));

  return (
    <ToolLayout tool={tool}>
      <div className="panel">
        <label className="field" htmlFor="height">Height in centimetres
          <input id="height" className="input" inputMode="decimal" value={height} onChange={(event) => setHeight(event.target.value)} />
        </label>
        <label className="field" htmlFor="weight">Weight in kilograms
          <input id="weight" className="input" inputMode="decimal" value={weight} onChange={(event) => setWeight(event.target.value)} />
        </label>
        <button type="button" className="btn btn-primary" onClick={() => {
          try {
            const next = calculateBmi(Number(height), Number(weight));
            setResult(next);
            setError("");
            toast("BMI calculated.");
          } catch (caught) {
            const message = caught instanceof Error ? caught.message : "Check the measurements.";
            setResult(null);
            setError(message);
            toast(message, "error");
          }
        }}>Calculate</button>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        {result ? (
          <div className="metric-grid">
            <div className="metric"><b>{result.bmi.toFixed(1)}</b><span>BMI</span></div>
            <div className="metric"><b>{result.category}</b><span>Category</span></div>
            <div className="metric"><b>{result.min.toFixed(1)}–{result.max.toFixed(1)} kg</b><span>Healthy weight range</span></div>
          </div>
        ) : <p className="muted">Enter height and weight to calculate.</p>}
        <p className="callout">BMI is a screening measure, not a medical diagnosis. It does not account for muscle, age, sex, or pregnancy.</p>
      </div>
    </ToolLayout>
  );
}
