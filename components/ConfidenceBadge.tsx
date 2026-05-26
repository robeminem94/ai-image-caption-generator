type ConfidenceBadgeProps = {
  score: number;
};

export default function ConfidenceBadge({ score }: ConfidenceBadgeProps) {
  const safeScore = Math.min(100, Math.max(0, Math.round(score)));
  const colorClass =
    safeScore >= 80
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : safeScore >= 55
        ? "bg-amber-50 text-amber-700 ring-amber-200"
        : "bg-rose-50 text-rose-700 ring-rose-200";

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1 ${colorClass}`}>
      {safeScore}% confidence
    </span>
  );
}
