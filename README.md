# AI Image Caption Generator

A clean, modern portfolio project that uses multimodal AI to analyze uploaded images and generate practical text outputs for accessibility, SEO, social media, and product-style content.

## Screenshots

Add screenshots here after running the app locally.

## Why this project matters

Images often need different text formats depending on the use case: accessibility alt text, social media captions, SEO descriptions, and product content. This project demonstrates how multimodal AI can turn visual input into practical, structured content outputs.

## Features

- Image upload with polished preview UI
- Client-side validation for PNG, JPG, JPEG, and WEBP files up to 5MB
- Optional context field for use-case guidance
- Tone selector: Professional, Friendly, Creative, Minimal, Sales-focused
- Output language selector: English or Dutch
- Server-side OpenAI vision analysis through `POST /api/analyze-image`
- Structured JSON output for reliable UI rendering
- Generated short description, detailed description, alt text, captions, SEO description, product title, hashtags, category, confidence score, uncertainty notes, accessibility notes, and content ideas
- Copy-to-clipboard buttons for key outputs and full results
- Saved results using local storage in version 1
- Responsive SaaS-style interface built with reusable components

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- OpenAI API with vision/image understanding
- Browser local storage

## How It Works

1. The user uploads an image in the analyze page.
2. The frontend validates file type and size, then converts the image to a base64 data URL.
3. The app sends the image and user settings to `/api/analyze-image`.
4. The API route validates the request and calls OpenAI from the server only.
5. The model returns structured JSON matching the app's result type.
6. The results page displays the output in cards with copy and save actions.
7. Saved results are stored in local storage for version 1.

## How To Run Locally

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Add your OpenAI API key to `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## OpenAI API Key

The OpenAI API key must stay server-side. This project reads it from:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Do not expose this key in frontend code, commit it to GitHub, or place it in public environment variables.

## Example Use Cases

- Accessibility alt text for websites and CMS content
- Instagram and LinkedIn captions for social media workflows
- SEO descriptions for blog images
- Product-style titles and descriptions for e-commerce images
- Content repurposing for marketing teams
- Quick visual summaries for image libraries

## What I Learned

- Image upload handling
- Multimodal AI
- Structured JSON output
- Accessibility-focused alt text
- Prompt design for vision models
- Building reusable UI components
- Client/server separation for API security

## Limitations

- AI can make mistakes when interpreting images
- It should not be used to identify real people
- Uploaded images are not permanently stored in version 1
- Human review is recommended for important content

## Security Notes

- The OpenAI API key is used only in server-side code
- Uploaded images are not written to disk in version 1
- Saved results use browser local storage only
- Production usage needs authentication, rate limiting, request monitoring, abuse protection, and secure image storage if images are retained

## Future Improvements

- User accounts
- Persistent database storage
- Batch image processing
- Brand voice presets
- Direct export to CSV
- Shopify/product feed export
- WordPress integration
- Multi-image comparison
- OCR for text inside images
- Team workspace

## Suggested Repository Description

AI-powered Next.js app that turns uploaded images into alt text, captions, SEO descriptions, hashtags, and structured content using OpenAI vision.
