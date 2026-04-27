import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { topic } = await req.json();

  if (!topic?.trim()) {
    return NextResponse.json({ error: "Липсва тема." }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Липсва API ключ." }, { status: 500 });
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 200,
      messages: [
        {
          role: "user",
          content: `Напиши хайку на тема "${topic}". Хайкуто трябва да е на български език и да следва структурата 5-7-5 срички. Върни само трите реда на хайкуто, без никакви допълнителни думи, обяснения или форматиране. Всеки ред на нов ред.`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("Anthropic error:", err);
    return NextResponse.json({ error: "Грешка при генерирането." }, { status: 500 });
  }

  const data = await response.json();
  const text = data.content?.[0]?.text?.trim() ?? "";
  const lines = text.split("\n").map((l: string) => l.trim()).filter(Boolean).slice(0, 3);

  if (lines.length < 3) {
    return NextResponse.json({ error: "Неуспешно генериране. Опитай отново." }, { status: 500 });
  }

  return NextResponse.json({ lines });
}
