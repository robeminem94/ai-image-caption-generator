import { LANGUAGES, TONES, type ImageAnalysisInput } from "@/lib/types";

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const SUPPORTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

const SUPPORTED_DATA_URL_PATTERN = /^data:image\/(png|jpe?g|webp);base64,/i;

export function formatFileSize(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export function validateImageFile(file: File): string | null {
  if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) {
    return "Please upload a PNG, JPG, JPEG, or WEBP image.";
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return `Please upload an image smaller than ${formatFileSize(MAX_IMAGE_SIZE_BYTES)}.`;
  }

  return null;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

function estimateDataUrlBytes(dataUrl: string) {
  const base64 = dataUrl.split(",")[1] ?? "";
  return Math.ceil((base64.length * 3) / 4);
}

export type ValidationResult =
  | { ok: true; data: ImageAnalysisInput }
  | { ok: false; error: string };

export function validateImageAnalysisInput(value: unknown): ValidationResult {
  if (!value || typeof value !== "object") {
    return { ok: false, error: "Request body must be a JSON object." };
  }

  const body = value as Partial<ImageAnalysisInput>;

  if (!body.imageBase64 || typeof body.imageBase64 !== "string") {
    return { ok: false, error: "Image data is required." };
  }

  if (!SUPPORTED_DATA_URL_PATTERN.test(body.imageBase64)) {
    return { ok: false, error: "Image must be a PNG, JPG, JPEG, or WEBP data URL." };
  }

  if (estimateDataUrlBytes(body.imageBase64) > MAX_IMAGE_SIZE_BYTES) {
    return { ok: false, error: `Image must be smaller than ${formatFileSize(MAX_IMAGE_SIZE_BYTES)}.` };
  }

  if (!body.fileName || typeof body.fileName !== "string") {
    return { ok: false, error: "File name is required." };
  }

  if (!body.tone || typeof body.tone !== "string" || !TONES.includes(body.tone as never)) {
    return { ok: false, error: "A valid tone is required." };
  }

  if (!body.language || !LANGUAGES.includes(body.language)) {
    return { ok: false, error: "A valid output language is required." };
  }

  if (body.context && body.context.length > 700) {
    return { ok: false, error: "Context must be 700 characters or fewer." };
  }

  return {
    ok: true,
    data: {
      imageBase64: body.imageBase64,
      fileName: body.fileName.trim(),
      context: body.context?.trim() || undefined,
      tone: body.tone,
      language: body.language,
    },
  };
}
