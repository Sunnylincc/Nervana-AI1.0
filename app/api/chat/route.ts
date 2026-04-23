import { NextResponse } from "next/server";

export const runtime = "edge";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  const { model, messages } = (await request
    .json()
    .catch(() => ({}))) as {
    model?: string;
    messages?: ChatMessage[];
  };

  const lastUser = [...(messages ?? [])]
    .reverse()
    .find((m) => m.role === "user");

  const reply = lastUser
    ? `(${model ?? "AI"} placeholder) Received: "${lastUser.content}". Connect an AI provider to enable real responses.`
    : "No message received.";

  return NextResponse.json({ reply });
}
