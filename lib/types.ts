export const TONES = [
  "Professional",
  "Friendly",
  "Creative",
  "Minimal",
  "Sales-focused",
] as const;

export const LANGUAGES = ["English", "Dutch"] as const;

export type Tone = (typeof TONES)[number];
export type OutputLanguage = (typeof LANGUAGES)[number];

export type ImageAnalysisInput = {
  imageBase64: string;
  fileName: string;
  context?: string;
  tone: string;
  language: OutputLanguage;
};

export type ImageAnalysisResult = {
  shortDescription: string;
  detailedDescription: string;
  altText: string;
  instagramCaption: string;
  linkedInCaption: string;
  seoDescription: string;
  productTitle: string;
  hashtags: string[];
  imageCategory: string;
  confidenceScore: number;
  uncertainDetails: string[];
  accessibilityNotes: string;
  contentIdeas: string[];
};

export type SavedImageResult = {
  id: string;
  fileName: string;
  imagePreview?: string;
  tone: string;
  language: string;
  result: ImageAnalysisResult;
  createdAt: string;
};
