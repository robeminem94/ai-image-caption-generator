import PageHeader from "@/components/PageHeader";

const sections = [
  {
    title: "AI vision analysis",
    body: "The app sends an uploaded image to a server-side API route, where an OpenAI vision model analyzes visible content and returns structured JSON.",
  },
  {
    title: "Practical content outputs",
    body: "The result includes alt text, short and detailed descriptions, social captions, SEO copy, product-style titles when relevant, hashtags, a category, confidence score, and uncertainty notes.",
  },
  {
    title: "Responsible output rules",
    body: "The prompt tells the model to describe only visible details, avoid identifying real people, avoid sensitive inferences, and clearly state uncertainty when details are not clear.",
  },
  {
    title: "Portfolio demo scope",
    body: "Version 1 uses local browser storage for saved results. It does not permanently store uploaded images, and important outputs should still be reviewed by a human before publication.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-5 py-14 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="About"
        title="How the AI Image Caption Generator works"
        description="A simple, production-minded portfolio project showing image upload, multimodal AI, structured output, and reusable UI components."
      />

      <section className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{section.body}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto mt-8 max-w-5xl rounded-3xl border border-slate-200 bg-slate-950 p-7 text-white shadow-soft sm:p-8">
        <h2 className="text-2xl font-semibold">Human review matters</h2>
        <p className="mt-3 leading-7 text-slate-300">
          AI-generated image descriptions are useful for speed and ideation, but they can still miss details or interpret visual context incorrectly. Accessibility, legal, product, and marketing content should be reviewed before use.
        </p>
      </section>
    </div>
  );
}
