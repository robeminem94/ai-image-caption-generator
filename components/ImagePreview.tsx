type ImagePreviewProps = {
  src?: string;
  fileName?: string;
};

export default function ImagePreview({ src, fileName }: ImagePreviewProps) {
  if (!src) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
        Image preview will appear here
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={fileName ? `Preview of ${fileName}` : "Uploaded image preview"} className="h-full max-h-[460px] w-full object-contain bg-slate-100" />
      {fileName ? (
        <figcaption className="border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
          {fileName}
        </figcaption>
      ) : null}
    </figure>
  );
}
