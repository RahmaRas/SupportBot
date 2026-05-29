import React, { useState } from "react";

export default function ChatInput({
  onSend,
}: {
  onSend: (text: string) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <div
      style={{ display: "flex", padding: "10px", borderTop: "1px solid #eee" }}
    >
      <input
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "20px",
          border: "1px solid #ccc",
        }}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && value.trim()) {
            onSend(value);
            setValue("");
          }
        }}
        placeholder="Type your message..."
      />
      <button
        style={{
          marginLeft: "8px",
          padding: "8px 16px",
          background: "#0070f3",
          color: "#fff",
          border: "none",
          borderRadius: "20px",
        }}
        onClick={() => {
          if (value.trim()) {
            onSend(value);
            setValue("");
          }
        }}
      >
        Send
      </button>
    </div>
  );
}
