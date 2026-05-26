"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import CopyButton from "@/components/CopyButton";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import ResultsGrid from "@/components/ResultsGrid";
import { deleteSavedResult, getSavedResults, subscribeToResultStorage } from "@/lib/localStorage";
import type { SavedImageResult } from "@/lib/types";

const emptySavedResults: SavedImageResult[] = [];

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function formatSavedResult(record: SavedImageResult) {
  return [
    `File: ${record.fileName}`,
    `Language: ${record.language}`,
    `Tone: ${record.tone}`,
    `Short description: ${record.result.shortDescription}`,
    `Alt text: ${record.result.altText}`,
    `Instagram caption: ${record.result.instagramCaption}`,
    `LinkedIn caption: ${record.result.linkedInCaption}`,
    `SEO description: ${record.result.seoDescription}`,
  ].join("\n");
}

export default function SavedPage() {
  const saved = useSyncExternalStore<SavedImageResult[]>(
    subscribeToResultStorage,
    getSavedResults,
    () => emptySavedResults,
  );
  const [selected, setSelected] = useState<SavedImageResult | null>(null);

  function handleDelete(id: string) {
    deleteSavedResult(id);
    if (selected?.id === id) setSelected(null);
  }

  return (
    <div className="px-5 py-14 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Saved"
        title="Saved image analyses"
        description="Version 1 stores saved results locally in your browser, including optional image previews."
      />

      <div className="mx-auto mt-12 max-w-7xl">
        {saved.length === 0 ? (
          <EmptyState
            title="No saved results"
            description="Save a generated analysis to keep it available in this browser."
            actionLabel="Analyze an image"
            actionHref="/analyze"
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <section className="grid gap-5">
              {saved.map((record) => (
                <article key={record.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex gap-4">
                    {record.imagePreview ? (
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={record.imagePreview} alt="Saved analysis preview" className="h-full w-full object-cover" />
                      </div>
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {record.result.imageCategory || "Uncategorized"}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {record.language}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {record.tone}
                        </span>
                      </div>
                      <h2 className="mt-3 line-clamp-2 text-lg font-semibold text-slate-950">
                        {record.result.shortDescription || record.fileName}
                      </h2>
                      <p className="mt-2 text-sm text-slate-500">Created {formatDate(record.createdAt)}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(record)}
                      className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                    >
                      Open details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(record.id)}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:text-rose-700"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <section className="space-y-5">
              {selected ? (
                <>
                  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm text-slate-500">Selected result</p>
                        <h2 className="mt-1 text-xl font-semibold text-slate-950">{selected.fileName}</h2>
                      </div>
                      <CopyButton value={formatSavedResult(selected)} label="Copy summary" />
                    </div>
                  </div>
                  <ResultsGrid result={selected.result} />
                </>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center text-slate-500">
                  Select a saved result to view full details.
                </div>
              )}
            </section>
          </div>
        )}

        {saved.length > 0 ? (
          <div className="mt-8 text-center">
            <Link href="/analyze" className="text-sm font-semibold text-slate-950 underline underline-offset-4">
              Analyze another image
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
