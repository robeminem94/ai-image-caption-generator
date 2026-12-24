import { NextResponse } from "next/server";
import { APIError } from "openai";
import { ImageAnalysisError } from "@/lib/errors";
import { analyzeImage } from "@/lib/imageAnalyzer";
import { readBodyText } from "@/lib/requestBody";
import { MAX_REQUEST_BYTES, validateImageAnalysisInput } from "@/lib/validation";

export const runtime = "nodejs";

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function toErrorResponse(error: unknown) {
  if (error instanceof ImageAnalysisError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }

  // Connection errors have no status.
  if (error instanceof APIError && (!error.status || error.status === 429 || error.status >= 500)) {
    return NextResponse.json(
      { error: "The AI service is busy or unavailable. Please try again later." },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { error: "Could not analyze the image. Please try again later." },
    { status: 500 },
  );
}

export async function POST(request: Request) {
  try {
    const text = await readBodyText(request, MAX_REQUEST_BYTES);

    if (text === null) {
      return NextResponse.json({ error: "The request is too large." }, { status: 413 });
    }

    const body = parseJson(text);

    if (body === undefined) {
      return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
    }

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
    // Details stay in the server log: upstream messages can contain account information.
    console.error("Image analysis failed:", error instanceof Error ? `${error.name}: ${error.message}` : error);
    return toErrorResponse(error);
  }
}
