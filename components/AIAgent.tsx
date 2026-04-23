"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

const MODEL_OPTIONS = ["Claude Sonnet", "OpenAI GPT-4o", "OpenAI GPT-4.1 mini"];

export default function AIAgent() {
  const pathname = usePathname();
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Claude Sonnet");

  const isAuthRoute = pathname?.startsWith("/auth");
  if (isAuthRoute) return null;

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
              onChange={(event) => setSelectedModel(event.target.value)}
            >
              {MODEL_OPTIONS.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </label>

          <div className="hp-agent-note">
            Current model: <strong>{selectedModel}</strong>
          </div>
          <textarea
            className="hp-agent-input"
            placeholder="Ask the agent to summarize today’s priorities..."
            rows={4}
          />
          <button type="button" className="hp-agent-send">
            Send
          </button>
        </div>
      ) : null}

      <button
        type="button"
        className="hp-fab"
        onClick={() => setAgentOpen((current) => !current)}
        aria-label="Open AI Agent"
      >
        {agentOpen ? "×" : "+"}
      </button>
    </div>
  );
}
