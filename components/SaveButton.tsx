"use client";

import { useEffect, useState } from "react";
import { saveResult } from "@/lib/localStorage";
import type { SavedImageResult } from "@/lib/types";

type SaveButtonProps = {
  record: SavedImageResult;
};

export default function SaveButton({ record }: SaveButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;

    const timeout = window.setTimeout(() => setSaved(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [saved]);

  function handleSave() {
    saveResult(record);
    setSaved(true);
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
    >
      {saved ? "Saved" : "Save result"}
    </button>
  );
}
