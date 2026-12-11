# Ai-tee

Generates print-ready T-shirt designs in batches. You give it a topic or a quote and a style, it asks an image model for several variations, and you download the set as a zip.

## What it does

- **Prompt shaping for print.** `src/lib/pollinations.ts` wraps every request with instructions for an isolated subject, transparent background, vector-style edges, high contrast and no stray text, plus a negative prompt against misspellings and warped letters. Text designs use `flux-pro`; illustration designs use `flux-dev`.
- **Batches by genre.** One request produces a set of variations across genres, and only successful images reach the progress callback (there is a test for exactly that: `pollinations.test.ts`).
- **Accounts.** Convex Auth with email one-time codes (`src/convex/auth/emailOtp.ts`), a users table and roles.
- **Model and key controls.** `ModelSelector` and `ApiKeyInput` components let you choose the model and supply your own Pollinations key instead of relying on a default.
- **Zip download** of the batch.

## Run it

```bash
npm install
npm run dev
```

It needs a Convex deployment: run `npx convex dev` once to create one and generate `src/convex/_generated`, and set `VITE_CONVEX_URL` (see `src/instrumentation.tsx`). `netlify.toml` is set up for a static deploy.

## What it does not do

- Nothing is printed or ordered. It produces images, not products.
- Generated images are not guaranteed to be safe for every print method; check resolution and transparency before sending a file to a printer.
- No payment, no credits, no usage limits.
- Early prototype from May 2026; the Convex schema is the stock auth/users scaffold plus what the generator needs.
