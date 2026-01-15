import { useState } from "react";

export default function GenerateShareCode() {
  const [code, setCode] = useState(null);
  const [expiresAt, setExpiresAt] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateCode = async () => {
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/share/generate", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();
    setCode(data.code);
    setExpiresAt(data.expiresAt);
    setLoading(false);
  };

  return (
    <div style={{ padding: "24px", maxWidth: "400px" }}>
      <h3>Share Heritage Check</h3>
      <p style={{ fontSize: "14px", color: "#4b5563" }}>
        Generate a private code to allow someone to check lineage compatibility
        with you. The code expires automatically.
      </p>

      {!code ? (
        <button onClick={generateCode} disabled={loading}>
          {loading ? "Generating..." : "Generate Share Code"}
        </button>
      ) : (
        <div
          style={{
            marginTop: "16px",
            padding: "16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            background: "#f9fafb",
          }}
        >
          <p style={{ fontSize: "24px", letterSpacing: "2px" }}>{code}</p>
          <p style={{ fontSize: "12px", color: "#6b7280" }}>
            Expires in 10 minutes
          </p>

          <button
            onClick={() => navigator.clipboard.writeText(code)}
            style={{ marginTop: "8px" }}
          >
            Copy Code
          </button>
        </div>
      )}
    </div>
  );
}
