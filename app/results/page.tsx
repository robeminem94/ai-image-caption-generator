"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import CopyButton from "@/components/CopyButton";
import EmptyState from "@/components/EmptyState";
import ImagePreview from "@/components/ImagePreview";
import PageHeader from "@/components/PageHeader";
import ResultsGrid from "@/components/ResultsGrid";
import SaveButton from "@/components/SaveButton";
import { clearLatestResult, getLatestResult, subscribeToResultStorage } from "@/lib/localStorage";
import type { ImageAnalysisResult, SavedImageResult } from "@/lib/types";

function formatResultForCopy(result: ImageAnalysisResult) {
  return [
    `Short description: ${result.shortDescription}`,
    `Detailed description: ${result.detailedDescription}`,
    `Alt text: ${result.altText}`,
    `Instagram caption: ${result.instagramCaption}`,
    `LinkedIn caption: ${result.linkedInCaption}`,
    `SEO description: ${result.seoDescription}`,
    `Product title: ${result.productTitle || "Not provided"}`,
    `Hashtags: ${result.hashtags.join(" ") || "Not provided"}`,
    `Category: ${result.imageCategory}`,
    `Confidence score: ${result.confidenceScore}%`,
    `Uncertain details: ${result.uncertainDetails.join(", ") || "None reported"}`,
    `Accessibility notes: ${result.accessibilityNotes}`,
    `Content ideas: ${result.contentIdeas.join("; ") || "Not provided"}`,
  ].join("\n");
}

export default function ResultsPage() {
  const record = useSyncExternalStore<SavedImageResult | null>(
    subscribeToResultStorage,
    getLatestResult,
    () => null,
  );

  if (!record) {
    return (
      <div className="px-5 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="No analysis yet"
          description="Upload an image to generate alt text, captions, SEO descriptions, and content ideas."
          actionLabel="Analyze an image"
          actionHref="/analyze"
        />
      </div>
    );
  }

  return (
    <div className="px-5 py-14 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Results"
        title="Your generated image content"
        description="Review the AI output, copy individual fields, save the result, or analyze another image."
      />

      <section className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="space-y-5">
          <ImagePreview src={record.imagePreview} fileName={record.fileName} />
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Settings</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                {record.language}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                {record.tone}
              </span>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              AI can misinterpret images. Review important content before publishing.
            </p>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap gap-3">
              <CopyButton value={record.result.altText} label="Copy alt text" />
              <CopyButton value={record.result.instagramCaption} label="Copy Instagram caption" />
              <CopyButton value={record.result.linkedInCaption} label="Copy LinkedIn caption" />
              <CopyButton value={record.result.seoDescription} label="Copy SEO description" />
              <CopyButton value={formatResultForCopy(record.result)} label="Copy all results" />
              <SaveButton record={record} />
              <Link
                href="/saved"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
              >
                View saved results
              </Link>
              <Link
                href="/analyze"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
              >
                Analyze another image
              </Link>
              <button
                type="button"
                onClick={clearLatestResult}
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-rose-700"
              >
                Clear result
              </button>
            </div>
          </div>

          <ResultsGrid result={record.result} />
        </div>
      </section>
    </div>
  );
}
