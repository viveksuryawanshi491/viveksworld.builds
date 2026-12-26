# Vivek's World Builds

Personal portfolio for **Vivek Suryawanshi** — Computer Engineering student at Vishwaniketan's Institute of Management and Engineering Technology (University of Mumbai), focused on **Data Analytics, AI, and Software Development**.

Visual branding: `viveksworld.builds` *(branding string, not a registered domain name)*

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + Radix/shadcn-style UI primitives (`Badge`, `Button`, `Card`, `Separator`, `Sheet`)
- **Framer Motion** with `MotionConfig reducedMotion="user"`
- Local fonts: `main_font.otf` (headings), `inter-latin.woff2` (body), `space-mono` (monospace labels)
- `next/image` with AVIF/WebP optimization

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |

## Project Structure

```text
app/
  page.tsx                  # Main portfolio page
  projects/page.tsx         # All projects grid
  projects/[slug]/page.tsx  # Static project case study pages (SSG)
  banner/page.tsx           # Brand banner preview
  layout.tsx                # Local fonts, SEO metadata, MotionProvider, Cursor
  icon.svg                  # Custom V monogram favicon
  robots.ts / sitemap.ts    # SEO crawler & sitemap routes
components/                 # Section & UI components
lib/projects.ts             # Single source of truth for project case studies
public/                     # Fonts and assets
```

## Replacing Remaining Placeholders

Your email, GitHub URL, LinkedIn URL, portrait (`/public/imgs/vivek.jpg`), and resume PDF (`/public/Vivek_Suryawanshi_Resume.pdf`) are already wired up. Before publishing, consider adding:

1. **Project repository links (`lib/projects.ts`)**:
   - Update each project's `github` field from your profile URL to its specific repository URL once ready.
2. **Project screenshots (`lib/projects.ts`)**:
   - Add your BlinkIT, CampusAI, and CivicFlow AI images inside `/public/imgs/<project>/` and list them in each project's `images` array.
3. **Certificate images (`components/beyond-code.tsx`)**:
   - Add or replace verified certificate images in `/public/imgs/achievements/` and update each item's `images` array.

## Deploying to GitHub & Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Vivek's World Builds portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Framework preset: **Next.js** (auto-detected).
3. Add optional environment variable:
   - `NEXT_PUBLIC_SITE_URL` = your deployed Vercel URL (or custom domain) so `robots.txt`, `sitemap.xml`, and Open Graph tags resolve accurately.
4. Click **Deploy**.
