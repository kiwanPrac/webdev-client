"use client";

import { useState } from "react";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(5);
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op: string) => {
    setError("");
    setResult("");

    try {
      const params = new URLSearchParams({
        a: String(a),
        b: String(b),
        operation: op,
      });

      const response = await fetch(`/api/lab5/calculator?${params}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      const symbols: Record<string, string> = {
        add: "+",
        subtract: "-",
        multiply: "×",
        divide: "÷",
      };

      setResult(
        `${data.a} ${symbols[data.operation]} ${data.b} = ${data.result}`
      );
    } catch {
      setError("Unable to calculate");
    }
  };

  return (
    <div>
      <h3>Calculator (Next.js Web API)</h3>

      <label>A:</label>
      <input
        type="number"
        value={a}
        onChange={(e) => setA(e.target.valueAsNumber)}
        className="rounded border px-2 py-1"
      />

      <br />

      <label>B:</label>
      <input
        type="number"
        value={b}
        onChange={(e) => setB(e.target.valueAsNumber)}
        className="rounded border px-2 py-1"
      />

      <br />

      <label>Operation:</label>
      <select
        value={operation}
        onChange={(e) => {
          setOperation(e.target.value);
          calculate(e.target.value);
        }}
        className="rounded border px-2 py-1"
      >
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="multiply">×</option>
        <option value="divide">÷</option>
      </select>

      <br />

      <button
        type="button"
        onClick={() => calculate(operation)}
        className="rounded bg-blue-600 px-3 py-1 text-white"
      >
        Calculate
      </button>

      <br />

      <input
        value={result}
        readOnly
        className="rounded border px-2 py-1"
      />

      {error && (
        <p className="rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}

      <hr />
    </div>
  );
}