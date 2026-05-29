import React from "react";
import { Message } from "../types";

export default function ChatMessage({ message }: { message: Message }) {
  const isBot = message.sender === "bot";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: isBot ? "flex-start" : "flex-end",
        margin: "8px 0",
      }}
    >
      <div
        style={{
          background: isBot ? "#f0f0f0" : "#0070f3",
          color: isBot ? "#000" : "#fff",
          padding: "10px 14px",
          borderRadius: "18px",
          maxWidth: "70%",
          fontSize: "14px",
        }}
      >
        {message.text}
      </div>
    </div>
  );
}
