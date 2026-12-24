"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "@/components/ImageUpload";
import PageHeader from "@/components/PageHeader";
import { createResultId, setLatestResult } from "@/lib/localStorage";
import { createThumbnail } from "@/lib/thumbnail";
import { fileToDataUrl, validateImageFile } from "@/lib/validation";
import { LANGUAGES, TONES, type ImageAnalysisInput, type ImageAnalysisResult, type OutputLanguage } from "@/lib/types";

export default function AnalyzePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>();
  const [context, setContext] = useState("");
  const [tone, setTone] = useState(TONES[0]);
  const [language, setLanguage] = useState<OutputLanguage>("English");
  const [fileError, setFileError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApiError(null);

    if (!file) {
      setFileError("Please upload an image before generating captions.");
      return;
    }

    const validationError = validateImageFile(file);
    if (validationError) {
      setFileError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      const imageBase64 = previewUrl ?? (await fileToDataUrl(file));
      const payload: ImageAnalysisInput = {
        imageBase64,
        fileName: file.name,
        context: context.trim() || undefined,
        tone,
        language,
      };

      const response = await fetch("/api/analyze-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as ImageAnalysisResult | { error?: string } | null;

      if (!response.ok) {
        throw new Error(data && "error" in data && data.error ? data.error : "Image analysis failed.");
      }

      const result = data as ImageAnalysisResult;
      setLatestResult({
        id: createResultId(),
        fileName: file.name,
        imagePreview: await createThumbnail(imageBase64),
        tone,
        language,
        result,
        createdAt: new Date().toISOString(),
      });

      startTransition(() => router.push("/results"));
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Something went wrong while analyzing this image.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="px-5 py-14 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Analyze"
        title="Generate structured image content"
        description="Upload one image, add optional context, choose a tone and language, then generate portfolio-ready AI outputs."
      />

      <form onSubmit={handleSubmit} className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.85fr]">
        <div className="glass-panel rounded-[2rem] p-5 sm:p-7">
          <ImageUpload
            file={file}
            previewUrl={previewUrl}
            error={fileError}
            onChange={(nextFile, nextPreview) => {
              setFile(nextFile);
              setPreviewUrl(nextPreview);
              setApiError(null);
            }}
            onError={setFileError}
          />
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div>
            <label htmlFor="context" className="text-sm font-semibold text-slate-950">
              Optional context
            </label>
            <textarea
              id="context"
              value={context}
              onChange={(event) => setContext(event.target.value)}
              maxLength={700}
              rows={5}
              placeholder="For example: This image is for a fashion webshop, a LinkedIn post, or a blog article."
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />
            <p className="mt-2 text-xs text-slate-500">{context.length}/700 characters</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-950">
              Tone
              <select
                value={tone}
                onChange={(event) => setTone(event.target.value as typeof tone)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              >
                {TONES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-950">
              Output language
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value as OutputLanguage)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              >
                {LANGUAGES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {apiError ? (
            <p className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {apiError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-7 flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading ? "Analyzing image..." : "Generate Captions"}
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-slate-500">
            Images are sent to the server-side API for analysis and are not permanently stored in version 1.
          </p>
        </div>
      </form>
    </div>
  );
}
