import { NextResponse } from "next/server";
import { analyzeImage } from "@/lib/imageAnalyzer";
import { validateImageAnalysisInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateImageAnalysisInput(body);

    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured on the server." },
        { status: 500 },
      );
    }

    const result = await analyzeImage(validation.data);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error.";

    return NextResponse.json(
      { error: `Could not analyze the image. ${message}` },
      { status: 500 },
    );
  }
}
