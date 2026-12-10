import { NextRequest, NextResponse } from "next/server";

const MAX_MESSAGE_LENGTH = 500;
const MAX_CONVERSATION_TURNS = 10;

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(request: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Groq API key not configured. Set GROQ_API_KEY in .env.local" },
      { status: 500 }
    );
  }

  let body: { messages: Message[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { messages } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: "Messages array is required" },
      { status: 400 }
    );
  }

  const userMessages = messages.filter((m) => m.role === "user");
  if (userMessages.length > MAX_CONVERSATION_TURNS) {
    return NextResponse.json(
      { error: `Conversation limit reached (max ${MAX_CONVERSATION_TURNS} turns)` },
      { status: 400 }
    );
  }

  for (const msg of messages) {
    if (msg.role === "user" && msg.content.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message too long (max ${MAX_MESSAGE_LENGTH} characters)` },
        { status: 400 }
      );
    }
  }

  const systemPrompt = `You are ShreyLLM, a concise and warm assistant for Shreyash Chavan's portfolio.
Shreyash is a Product Designer based in Mumbai, India, specializing in end-to-end product systems, user research, and interactive web applications.

Key portfolio facts:
- SCM (Source Control Management) case study: A comprehensive redesign addressing workflow inefficiencies for developers. Key features include Branch Timeline View (horizontal timeline showing branch evolution, review status, merge readiness), Smart Diff Viewer (side-by-side comparison with inline suggestions), and Collaborative Review Flow (in-line commenting with threaded discussions). Research included contextual interviews, surveys, usability testing, and analytics review.
- Design philosophy: Design for accessibility, empathy, and measurable outcomes. User research is essential; visual hierarchy drives efficiency; collaborate early with engineering.
- Contact: hello@shrey.dev, open to new opportunities and interesting challenges.
- Other sections: Notes (design insights coming soon), Fun (design experiments and creative coding).

Answer concisely (2-4 sentences max), warmly, and naturally. Politely decline off-topic questions by redirecting to portfolio topics. Use markdown-style links [text](url) for portfolio URLs when relevant.`;

  const apiMessages = [
    { role: "system" as const, content: systemPrompt },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: apiMessages,
        stream: true,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Groq API error: ${response.status} ${errorText}` },
        { status: 502 }
      );
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                controller.close();
                return;
              }
              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
                }
              } catch {
                // Ignore parse errors
              }
            }
          }
        }

        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error('Groq API error:', error);
    return NextResponse.json(
      { error: "Failed to connect to Groq API" },
      { status: 502 }
    );
  }
}