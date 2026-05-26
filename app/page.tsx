import Link from "next/link";

const useCases = [
  "Accessibility alt text",
  "Social media captions",
  "E-commerce product descriptions",
  "Blog image SEO",
  "Marketing content",
  "Content repurposing",
];

const steps = [
  "Upload an image",
  "AI analyzes the visual content",
  "Generate captions, alt text, and SEO descriptions",
];

export default function LandingPage() {
  return (
    <div className="px-5 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
            Multimodal AI content tool
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            AI Image Caption Generator
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Upload an image and generate alt text, captions, SEO descriptions, and content ideas.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/analyze"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Analyze an Image
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-slate-950"
            >
              How it works
            </Link>
          </div>
        </div>

        <div className="glass-panel rounded-[2rem] p-5 sm:p-7">
          <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-soft">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-300">Generated output</p>
                <p className="font-semibold">Structured JSON-ready content</p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-200">
                92% confidence
              </span>
            </div>
            <div className="mt-5 grid gap-3">
              {[
                "Short description",
                "Accessibility alt text",
                "Instagram caption",
                "SEO image description",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    Clear, practical copy based on visible image details only.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl">
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-700">
                {index + 1}
              </span>
              <h2 className="mt-5 text-xl font-semibold text-slate-950">{step}</h2>
              <p className="mt-3 text-slate-600">
                A focused workflow that turns one uploaded image into reusable content formats.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Use cases</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Built for practical content workflows</h2>
          </div>
          <Link href="/analyze" className="text-sm font-semibold text-slate-950 underline underline-offset-4">
            Start generating
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase) => (
            <div key={useCase} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700">
              {useCase}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
