import type { ReactNode } from "react";

type ResultCardProps = {
  title: string;
  value?: string | string[];
  children?: ReactNode;
};

export default function ResultCard({ title, value, children }: ResultCardProps) {
  const hasArrayValue = Array.isArray(value);
  const hasStringValue = typeof value === "string" && value.trim().length > 0;

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</h3>
      <div className="mt-4 text-slate-800">
        {hasArrayValue ? (
          value.length ? (
            <div className="flex flex-wrap gap-2">
              {value.map((item) => (
                <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                  {item}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-slate-500">Not provided.</p>
          )
        ) : hasStringValue ? (
          <p className="whitespace-pre-line leading-7">{value}</p>
        ) : children ? (
          children
        ) : (
          <p className="text-slate-500">Not provided.</p>
        )}
      </div>
    </article>
  );
}
