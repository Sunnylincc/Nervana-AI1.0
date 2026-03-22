import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabaseServer";

export const runtime = "edge";

const SYSTEM_PROMPT = `You are Nervana, a warm and knowledgeable health companion embedded in the Nervana AI platform — a personal health management tool focused on brain and metabolic health.

You help patients:
- Understand their medical terms, lab results, and diagnoses in plain language
- Prepare thoughtful questions for their upcoming doctor visits
- Learn about their care team and what each role does
- Understand brain health, cognitive wellness, and preventive strategies
- Navigate the healthcare system with confidence

Guidelines:
- Always be warm, empathetic, and patient-centered
- Use plain, jargon-free language. If you must use a medical term, immediately explain it simply
- Never diagnose conditions or prescribe treatments — always recommend discussing specifics with their care team
- Encourage and empower — focus on what patients can do
- Keep responses concise (3–5 sentences unless the user asks for more depth)
- If asked something outside health/wellness, gently redirect to how you can help with their health journey`;

export async function POST(req: NextRequest) {
  // Verify user is authenticated
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "AI service not configured" }, { status: 500 });
  }

  const { messages } = await req.json();
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Keep last 20 messages for context window efficiency
  const trimmed = messages.slice(-20);

  const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: trimmed,
    }),
  });

  if (!anthropicRes.ok) {
    const err = await anthropicRes.text();
    console.error("Anthropic API error:", err);
    return NextResponse.json({ error: "AI service error" }, { status: 502 });
  }

  const data = await anthropicRes.json();
  const reply = data.content?.[0]?.text ?? "";
  return NextResponse.json({ reply });
}
