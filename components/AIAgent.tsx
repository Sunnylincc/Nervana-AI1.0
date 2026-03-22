"use client";

import { useState } from "react";

const modelOptions = ["Claude Sonnet", "OpenAI GPT-4o", "OpenAI GPT-4.1 mini"];

export default function AIAgent() {
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Claude Sonnet");
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);

  function handleSend() {
    if (!prompt.trim()) return;
    const userMsg = prompt.trim();
    setPrompt("");
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMsg },
      {
        role: "assistant",
        text: `(${selectedModel}) This is a demo response. In production, your message will be processed by ${selectedModel} and provide personalised health insights based on your Nervana AI data.`,
      },
    ]);
  }

  return (
    <div className="hp-agent">
      {agentOpen ? (
        <div className="hp-agent-panel">
          <div className="hp-agent-header">
            <div>
              <p className="hp-agent-eyebrow">AI Agent</p>
              <strong className="hp-agent-title">Health Copilot</strong>
            </div>
            <button
              type="button"
              className="hp-agent-close"
              onClick={() => setAgentOpen(false)}
              aria-label="Close AI Agent"
            >
              ×
            </button>
          </div>

          <label className="hp-agent-field">
            <span>Model</span>
            <select
              className="hp-agent-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
            >
              {modelOptions.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </label>

          {messages.length > 0 && (
            <div className="hp-agent-messages">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={m.role === "user" ? "hp-agent-msg hp-agent-msg--user" : "hp-agent-msg hp-agent-msg--ai"}
                >
                  <span className="hp-agent-msg-label">{m.role === "user" ? "You" : "Copilot"}</span>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
          )}

          <textarea
            className="hp-agent-input"
            placeholder="Ask about your health data, priorities, medications…"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <div className="hp-agent-note">
            Using: <strong>{selectedModel}</strong> · Press Enter to send
          </div>
          <button type="button" className="hp-agent-send" onClick={handleSend}>
            Send
          </button>
        </div>
      ) : null}

      <button
        type="button"
        className="hp-fab"
        onClick={() => setAgentOpen((c) => !c)}
        aria-label="Open AI Agent"
        title="Open Health Copilot AI Agent"
      >
        {agentOpen ? "×" : "🤖"}
      </button>
    </div>
  );
}
