import type { ImageAnalysisInput, ImageAnalysisResult } from "@/lib/types";
import { ImageAnalysisError } from "@/lib/errors";
import { getOpenAIClient } from "@/lib/openai";

const analysisJsonSchema = {
  name: "image_analysis_result",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      shortDescription: { type: "string" },
      detailedDescription: { type: "string" },
      altText: { type: "string" },
      instagramCaption: { type: "string" },
      linkedInCaption: { type: "string" },
      seoDescription: { type: "string" },
      productTitle: { type: "string" },
      hashtags: { type: "array", items: { type: "string" } },
      imageCategory: { type: "string" },
      confidenceScore: { type: "number", minimum: 0, maximum: 100 },
      uncertainDetails: { type: "array", items: { type: "string" } },
      accessibilityNotes: { type: "string" },
      contentIdeas: { type: "array", items: { type: "string" } },
    },
    required: [
      "shortDescription",
      "detailedDescription",
      "altText",
      "instagramCaption",
      "linkedInCaption",
      "seoDescription",
      "productTitle",
      "hashtags",
      "imageCategory",
      "confidenceScore",
      "uncertainDetails",
      "accessibilityNotes",
      "contentIdeas",
    ],
  },
} as const;

function toStringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function toStringArray(value: unknown) {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean)
    : [];
}

function normalizeResult(value: unknown): ImageAnalysisResult {
  const result = value && typeof value === "object" ? (value as Partial<ImageAnalysisResult>) : {};
  const confidenceScore = Number(result.confidenceScore);

  return {
    shortDescription: toStringValue(result.shortDescription),
    detailedDescription: toStringValue(result.detailedDescription),
    altText: toStringValue(result.altText),
    instagramCaption: toStringValue(result.instagramCaption),
    linkedInCaption: toStringValue(result.linkedInCaption),
    seoDescription: toStringValue(result.seoDescription),
    productTitle: toStringValue(result.productTitle),
    hashtags: toStringArray(result.hashtags),
    imageCategory: toStringValue(result.imageCategory),
    confidenceScore: Number.isFinite(confidenceScore)
      ? Math.min(100, Math.max(0, Math.round(confidenceScore)))
      : 0,
    uncertainDetails: toStringArray(result.uncertainDetails),
    accessibilityNotes: toStringValue(result.accessibilityNotes),
    contentIdeas: toStringArray(result.contentIdeas),
  };
}

function buildPrompt(input: ImageAnalysisInput) {
  const contextLine = input.context
    ? `User context: ${input.context}`
    : "User context: none provided.";

  return `Analyze the uploaded image and return practical content outputs.

${contextLine}
Tone: ${input.tone}
Output language: ${input.language}
Original file name: ${input.fileName}

Rules:
- Return only valid JSON matching the requested schema.
- Only describe what is visible in the image.
- Do not invent details, locations, brand names, text, materials, dates, emotions, or identities.
- If something is uncertain, say it is uncertain and add it to uncertainDetails.
- Do not identify real people or guess private or sensitive attributes.
- If people appear, describe only visible, non-sensitive details such as pose, clothing, and setting.
- Keep altText clear, useful for screen readers, and not overly long.
- Keep captions natural and specific without sounding overly AI-generated.
- Use the selected tone and output language for all user-facing text.
- If the image is not clearly a product, leave productTitle empty or make it very general.
- confidenceScore must be between 0 and 100 and reflect how confidently the visible content can be described.
- Suggested hashtags should be relevant and not excessive.`;
}

function parseContent(content: string | null | undefined): unknown {
  try {
    return JSON.parse(content ?? "");
  } catch {
    throw new ImageAnalysisError("The AI model returned an unusable response. Please try again.", 502);
  }
}

export async function analyzeImage(input: ImageAnalysisInput): Promise<ImageAnalysisResult> {
  const openai = getOpenAIClient();

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.25,
    max_tokens: 1600,
    response_format: {
      type: "json_schema",
      json_schema: analysisJsonSchema,
    },
    messages: [
      {
        role: "system",
        content:
          "You are a careful AI vision assistant that writes useful, honest image captions, alt text, SEO descriptions, and content ideas without guessing unsupported details.",
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: buildPrompt(input),
          },
          {
            type: "image_url",
            image_url: {
              url: input.imageBase64,
              detail: "auto",
            },
          },
        ],
      },
    ],
  });

  const choice = response.choices[0];

  if (choice?.message?.refusal || choice?.finish_reason === "content_filter") {
    throw new ImageAnalysisError("The AI model declined to describe this image. Please try a different image.", 422);
  }

  if (choice?.finish_reason === "length") {
    throw new ImageAnalysisError("The AI response was too long and got cut off. Please try again.", 502);
  }

  return normalizeResult(parseContent(choice?.message?.content));
}
