import { model } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic, platform, tone } = await req.json();

    const prompt = `
      You are an expert social media content strategist.
      Generate 3 distinct content ideas for ${platform} based on the topic: "${topic}".
      Tone: ${tone || "Professional"}.

      For each idea, provide:
      1. A catchy Headline/Hook.
      2. A brief description of the visual/creative.
      3. A short caption draft.

      Return the response as valid JSON in the following format:
      {
        "ideas": [
          {
            "headline": "...",
            "visual": "...",
            "caption": "..."
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up markdown code blocks if present
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return NextResponse.json(JSON.parse(cleanedText));
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Failed to generate content" }, { status: 500 });
  }
}
