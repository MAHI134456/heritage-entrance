import { useState } from "react";

export default function LineageForm() {
  const [lineage, setLineage] = useState([{ generation: 1, name: "" }]);
  const [loadedLineage, setLoadedLineage] = useState(null);

  const handleChange = (index, value) => {
    const updated = [...lineage];
    updated[index].name = value;
    setLineage(updated);
  };

  const addGeneration = () => {
    setLineage([...lineage, { generation: lineage.length + 1, name: "" }]);
  };

  const removeGeneration = () => {
    if (lineage.length > 1) {
      setLineage(lineage.slice(0, -1));
    }
  };

  const handleSubmit = async () => {
    const cleaned = lineage
      .map((l) => ({
        generation: l.generation,
        name: l.name.trim(),
      }))
      .filter((l) => l.name !== "");

    const token = localStorage.getItem("token");

    if (!token) {
      alert("You must be logged in to save your lineage.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/lineage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cleaned),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        alert("Lineage saved successfully");
      } else {
        const msg =
          data.error || data.message || res.statusText || "Unknown error";
        alert(`Failed to save lineage: ${msg}`);
      }
    } catch (err) {
      alert(`Network error: ${err.message}`);
    }
  };

  const handleAnonymousLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/anonymous", {
        method: "POST",
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        alert("Logged in anonymously — token saved to localStorage.");
      } else {
        const msg =
          data.error || data.message || res.statusText || "Unknown error";
        alert(`Anonymous login failed: ${msg}`);
      }
    } catch (err) {
      alert(`Network error: ${err.message}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out (token removed)");
  };

  const handleLoadMyLineage = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to load your lineage.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/lineage", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setLoadedLineage(data.lineage || []);
      } else {
        const msg = data.error || res.statusText || "Unknown error";
        alert(`Failed to load lineage: ${msg}`);
      }
    } catch (err) {
      alert(`Network error: ${err.message}`);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Enter Your Lineage</h2>
      <p>You can enter as many generations as you know.</p>

      {lineage.map((item, index) => (
        <div key={item.generation} style={{ marginBottom: "10px" }}>
          <label>Generation {item.generation}</label>
          <input
            type="text"
            placeholder="Ancestor name"
            value={item.name}
            onChange={(e) => handleChange(index, e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
      ))}

      <button onClick={addGeneration}>+ Add Generation</button>
      <button onClick={removeGeneration} style={{ marginLeft: "10px" }}>
        − Remove Last
      </button>

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleSubmit}>Save Lineage</button>
        <button onClick={handleAnonymousLogin} style={{ marginLeft: "10px" }}>
          Use Anonymous Login
        </button>
        <button onClick={handleLoadMyLineage} style={{ marginLeft: "10px" }}>
          Load My Lineage
        </button>
        <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
          Logout
        </button>
      </div>
      {loadedLineage && (
        <div style={{ marginTop: "20px" }}>
          <h3>Your Saved Lineage</h3>
          {loadedLineage.length === 0 && <p>No saved lineage.</p>}
          {loadedLineage.map((item) => (
            <div key={item.generation}>
              Generation {item.generation}: {item.name || "(decryption failed)"}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
