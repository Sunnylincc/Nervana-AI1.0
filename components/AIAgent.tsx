"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const MODEL_OPTIONS = ["gpt-4o-mini", "gpt-4o"];

type Message = { role: "user" | "assistant"; content: string };

export default function AIAgent() {
  const pathname = usePathname();
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("gpt-4o-mini");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const isAuthRoute = pathname?.startsWith("/auth");
  if (isAuthRoute) return null;

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    const userMessage: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setSending(true);
    scrollToBottom();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          messages: [...messages, userMessage],
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { reply?: string; error?: string }
        | null;

      const reply =
        data?.reply ??
        (data?.error
          ? `Error: ${data.error}`
          : "The chat backend is not configured yet. Connect an AI provider to enable real responses.");

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Could not reach the chat service. Please try again later.",
        },
      ]);
    } finally {
      setSending(false);
      scrollToBottom();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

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

          {messages.length > 0 ? (
            <div className="hp-agent-messages">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`hp-agent-message hp-agent-message--${message.role}`}
                >
                  {message.content}
                </div>
              ))}
              {sending ? (
                <div className="hp-agent-message hp-agent-message--assistant hp-agent-message--typing">
                  …
                </div>
              ) : null}
              <div ref={messagesEndRef} />
            </div>
          ) : null}

          <textarea
            className="hp-agent-input"
            placeholder="Ask the agent to summarize today’s priorities..."
            rows={4}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={sending}
          />
          <button
            type="button"
            className="hp-agent-send"
            onClick={handleSend}
            disabled={sending || input.trim().length === 0}
          >
            {sending ? "Sending…" : "Send"}
          </button>
        </div>
      ) : null}

      <button
        type="button"
        className="hp-fab"
        onClick={() => setAgentOpen((current) => !current)}
        aria-label={agentOpen ? "Close AI Agent" : "Open AI Agent"}
      >
        {agentOpen ? (
          "×"
        ) : (
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>
    </div>
  );
}
