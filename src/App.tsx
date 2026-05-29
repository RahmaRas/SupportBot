import React, { useState, useCallback } from "react";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import { Message } from "./types";
import "./styles.css";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm your Support Assistant. How can I help you today?",
      sender: "bot",
    },
  ]);

  const handleSend = useCallback((text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMsg]);
    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thanks for reaching out! Let me connect you with the right support. If this is urgent, click Escalate.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  }, []);

  return (
    <div className="app">
      <div className="header">
        <span>🤖 Support Assistant</span>
        <button className="escalate">Escalate</button>
      </div>
      <div className="messages">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}
      </div>
      <ChatInput onSend={handleSend} />
    </div>
  );
}
