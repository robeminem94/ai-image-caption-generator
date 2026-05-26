"use client";

import { useRef, useState } from "react";
import ImagePreview from "@/components/ImagePreview";
import { fileToDataUrl, validateImageFile } from "@/lib/validation";

type ImageUploadProps = {
  file: File | null;
  previewUrl?: string;
  error?: string | null;
  onChange: (file: File | null, previewUrl?: string) => void;
  onError: (message: string | null) => void;
};

export default function ImageUpload({ file, previewUrl, error, onChange, onError }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  async function handleFile(nextFile?: File) {
    if (!nextFile) return;

    const validationError = validateImageFile(nextFile);
    if (validationError) {
      onError(validationError);
      onChange(null, undefined);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    try {
      const preview = await fileToDataUrl(nextFile);
      onError(null);
      onChange(nextFile, preview);
    } catch (readError) {
      onError(readError instanceof Error ? readError.message : "Could not read this image.");
      onChange(null, undefined);
    }
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          void handleFile(event.dataTransfer.files[0]);
        }}
        className={`rounded-3xl border border-dashed p-6 transition ${
          isDragging ? "border-slate-950 bg-slate-100" : "border-slate-300 bg-white/78"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
            IMG
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-950">Upload an image</p>
            <p className="mt-1 text-sm text-slate-500">PNG, JPG, JPEG, or WEBP up to 5MB.</p>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Choose image
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      <ImagePreview src={previewUrl} fileName={file?.name} />
    </div>
  );
}
