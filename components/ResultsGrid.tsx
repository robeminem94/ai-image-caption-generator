import ConfidenceBadge from "@/components/ConfidenceBadge";
import ResultCard from "@/components/ResultCard";
import type { ImageAnalysisResult } from "@/lib/types";

type ResultsGridProps = {
  result: ImageAnalysisResult;
};

export default function ResultsGrid({ result }: ResultsGridProps) {
  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <ResultCard title="Short description" value={result.shortDescription} />
      <ResultCard title="Image category" value={result.imageCategory} />
      <ResultCard title="Detailed description" value={result.detailedDescription} />
      <ResultCard title="Accessibility alt text" value={result.altText} />
      <ResultCard title="Instagram caption" value={result.instagramCaption} />
      <ResultCard title="LinkedIn caption" value={result.linkedInCaption} />
      <ResultCard title="SEO image description" value={result.seoDescription} />
      <ResultCard title="Product title" value={result.productTitle} />
      <ResultCard title="Suggested hashtags" value={result.hashtags} />
      <ResultCard title="Confidence score">
        <ConfidenceBadge score={result.confidenceScore} />
      </ResultCard>
      <ResultCard
        title="Uncertain details"
        value={result.uncertainDetails.length ? result.uncertainDetails : ["No major uncertainties reported."]}
      />
      <ResultCard title="Accessibility notes" value={result.accessibilityNotes} />
      <ResultCard title="Content ideas" value={result.contentIdeas} />
    </section>
  );
}
