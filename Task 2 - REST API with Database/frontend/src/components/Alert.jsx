// src/components/Alert.jsx
import React from "react";

export default function Alert({ type = "success", message, onClose }) {
  if (!message) return null;
  const bg = type === "success" ? "bg-green-100" : "bg-red-100";
  const border = type === "success" ? "border-green-400" : "border-red-400";

  return (
    <div style={{ margin: "10px 0", padding: "10px", border: "1px solid", borderRadius: 6 }}>
      <strong style={{ display: "block", marginBottom: 6 }}>
        {type === "success" ? "Success" : "Error"}
      </strong>
      <div>{message}</div>
      <button onClick={onClose} style={{ marginTop: 8 }}>Close</button>
    </div>
  );
}
