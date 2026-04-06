import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { model, messages, openaiKey } = await req.json();

  const isOpenAI = model.startsWith("OpenAI");

  if (isOpenAI) {
    const apiKey = openaiKey || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OpenAI API key not configured. Add it in Settings." }, { status: 400 });
    }

    const modelId = model === "OpenAI GPT-4o" ? "gpt-4o" : "gpt-4.1-mini";

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model: modelId, messages }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json(
        { error: (err as { error?: { message?: string } }).error?.message ?? "OpenAI request failed" },
        { status: res.status }
      );
    }

    const data = await res.json() as { choices: { message: { content: string } }[] };
    return NextResponse.json({ content: data.choices[0].message.content });
  }

  // Claude (Anthropic)
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  if (!anthropicKey) {
    return NextResponse.json({ error: "Anthropic API key not configured." }, { status: 400 });
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": anthropicKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    return NextResponse.json(
      { error: (err as { error?: { message?: string } }).error?.message ?? "Anthropic request failed" },
      { status: res.status }
    );
  }

  const data = await res.json() as { content: { text: string }[] };
  return NextResponse.json({ content: data.content[0].text });
}
