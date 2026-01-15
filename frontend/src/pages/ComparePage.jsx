import { useState } from "react";
import ComparisonResult from "../components/ComparisonResult";

export default function ComparePage() {
  const [result, setResult] = useState(null);

  const handleCompare = async () => {
    const res = await fetch("http://localhost:5000/api/share/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: shareCode,
        partnerLineage,
      }),
    });

    const data = await res.json();
    setResult(data);
  };

  const reset = () => setResult(null);

  return (
    <div>
      {!result ? (
        <button onClick={handleCompare}>Check Heritage</button>
      ) : (
        <ComparisonResult result={result} onReset={reset} />
      )}
    </div>
  );
}
