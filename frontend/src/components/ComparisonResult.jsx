export default function ComparisonResult({ result, onReset }) {
  if (!result) return null;

  const isRestricted = result.status === "RESTRICTED";

  return (
    <div
      style={{
        border: "1px solid",
        borderColor: isRestricted ? "#dc2626" : "#16a34a",
        backgroundColor: isRestricted ? "#fef2f2" : "#f0fdf4",
        padding: "24px",
        borderRadius: "12px",
        maxWidth: "420px",
        margin: "24px auto",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: isRestricted ? "#dc2626" : "#166534",
          fontSize: "22px",
          marginBottom: "12px",
        }}
      >
        {isRestricted
          ? "Cultural Restriction Found"
          : "No Cultural Restriction Found"}
      </h2>

      <p style={{ marginBottom: "16px", color: "#374151" }}>
        {isRestricted
          ? "A common ancestor was found within the restricted generation range."
          : "No common ancestor was found within the restricted generation range."}
      </p>

      {isRestricted && (
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "16px",
            fontSize: "14px",
            color: "#374151",
          }}
        >
          <p>
            <strong>Your generation:</strong> {result.generationA}
          </p>
          <p>
            <strong>Their generation:</strong> {result.generationB}
          </p>
        </div>
      )}

      <button
        onClick={onReset}
        style={{
          padding: "10px 16px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#2563eb",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Start New Check
      </button>
    </div>
  );
}
