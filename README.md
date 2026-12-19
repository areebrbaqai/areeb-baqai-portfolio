# Areeb Baqai: Portfolio

Personal portfolio built with **Next.js 15 (App Router)**, **React 19**, and **TypeScript**. No database and no environment variables, so it deploys to Vercel with zero configuration.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Edit content

All text (summary, experience, projects, skills, education, links) lives in **`data/resume.ts`**.

- `showPhone`: set to `true` to show your phone number in the Contact section.
- `siteUrl`: change to your final Vercel or custom domain (used for SEO / social previews).
- Résumé PDF: replace `public/Areeb_Baqai_Resume.pdf` with a newer copy, keeping the same file name.

## Deploy to Vercel

**Option A: GitHub (recommended)**
1. Push this folder to a new GitHub repository.
2. Go to vercel.com → **Add New… → Project** → import the repo.
3. Vercel detects Next.js automatically. Click **Deploy**.

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

After deploying, update `siteUrl` in `data/resume.ts` and redeploy.
