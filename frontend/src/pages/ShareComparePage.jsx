import { useState } from "react";
import ComparisonResult from "../components/ComparisonResult";

export default function ShareComparePage() {
  const [code, setCode] = useState("");
  const [lineage, setLineage] = useState([{ generation: 1, name: "" }]);
  const [result, setResult] = useState(null);

  const handleCompare = async () => {
    const res = await fetch("http://localhost:5000/api/share/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        partnerLineage: lineage,
      }),
    });

    const data = await res.json();
    setResult(data);
  };

  if (result) {
    return <ComparisonResult result={result} onReset={() => setResult(null)} />;
  }

  return (
    <div style={{ padding: "24px", maxWidth: "420px" }}>
      <h3>Check Using Share Code</h3>

      <input
        placeholder="Enter share code"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        style={{ marginBottom: "12px", width: "100%" }}
      />

      <input
        placeholder="Your father’s name"
        onChange={(e) => setLineage([{ generation: 1, name: e.target.value }])}
        style={{ marginBottom: "12px", width: "100%" }}
      />

      <button onClick={handleCompare}>Check Heritage</button>
    </div>
  );
}
