import { NextResponse } from "next/server";

console.log("OPENAI_API_KEY:", process.env.OPENAI_API_KEY);


export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    // Quick check if API key is loaded
    if (!process.env.OPENAI_API_KEY) {
      console.error("OpenAI API key is missing!");
      return NextResponse.json(
        { error: "Server misconfiguration: OpenAI API key missing" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are an AI study assistant. Explain topics clearly, step-by-step, using simple language and examples.",
          },
          { role: "user", content: question },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI error:", data);
      return NextResponse.json(
        { error: data.error?.message || "OpenAI request failed" },
        { status: 500 }
      );
    }

    if (!data.choices || !data.choices.length) {
      console.error("Unexpected OpenAI response:", data);
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      answer: data.choices[0].message.content,
    });
  } catch (err) {
    console.error("Server crash:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
