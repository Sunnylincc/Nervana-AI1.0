import { NextResponse } from "next/server";

export const runtime = "edge";

type ChatMessage = { role: "user" | "assistant"; content: string };

const OPENAI_MODEL_MAP: Record<string, string> = {
  "OpenAI GPT-4o": "gpt-4o",
  "OpenAI GPT-4.1 mini": "gpt-4.1-mini",
};

const SYSTEM_PROMPT =
  "You are Nervana AI's Health Copilot, a concise and supportive assistant that helps users understand their health data, pathway, and daily habits. Keep answers clear, specific, and practical. You are not a doctor and should remind users to consult a clinician for medical decisions.";

export async function POST(request: Request) {
  const { model, messages } = (await request
    .json()
    .catch(() => ({}))) as {
    model?: string;
    messages?: ChatMessage[];
  };

  if (!messages || messages.length === 0) {
    return NextResponse.json({ error: "No message received." }, { status: 400 });
  }

  const openaiModel = model ? OPENAI_MODEL_MAP[model] : undefined;

  if (!openaiModel) {
    return NextResponse.json({
      reply: `${model ?? "This model"} is not configured yet. Please select an OpenAI model.`,
    });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not set on the server." },
      { status: 500 },
    );
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: openaiModel,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return NextResponse.json(
        { error: `OpenAI request failed (${res.status}): ${errText.slice(0, 300)}` },
        { status: 502 },
      );
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "OpenAI returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to reach OpenAI: ${message}` },
      { status: 502 },
    );
  }
}
