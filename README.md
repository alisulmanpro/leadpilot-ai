# LeadPilot AI

**Find the right leads. Write a better first email.**

LeadPilot AI is a responsive SaaS landing page for a fictional B2B outreach product. It shows how agencies and sales teams could go from researching prospects to reviewing a personalized first email, without sending anything automatically.

[Desktop design ↗](https://www.figma.com/design/CWHCuqc0jpiTiXlejghTz6?node-id=1-5) · [Mobile design ↗](https://www.figma.com/design/CWHCuqc0jpiTiXlejghTz6?node-id=1-255)

## Explore the demo

| Section | What to try |
| --- | --- |
| Campaign preview | Select **Explore demo** to jump to a sample campaign with a prospect list, draft sequence, and review status. |
| How it works | Follow the three steps: set your criteria, build a shortlist, and review the outreach. |
| Pricing | Select a plan to open its details. Plan prices are illustrative and there is no checkout. |
| FAQ and footer | Expand or collapse the answers, or use the footer links to jump to a section. |

The design uses a dark palette, lime accents, and a dashboard built with HTML and CSS rather than a screenshot. The layout adapts to small screens, and the entrance animations respect system reduced-motion preferences.

This is a **frontend portfolio project**. All dashboard records are sample data. There are no accounts, live AI features, email sending, or payments.

## Tech stack

- **Next.js App Router + TypeScript** for the statically rendered landing page
- **Tailwind CSS + CSS** for layout, responsive styles, and the visual theme
- **Framer Motion** for subtle entrance animations
- **pnpm** for dependency management

## Run locally

Use Node.js 24 (tested) and pnpm 11.25.0, the version pinned in `package.json`.

```bash
git clone https://github.com/alisulmanpro/leadpilot-ai.git
cd leadpilot-ai
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables or API keys are required.

```bash
pnpm build       # Create the production build
pnpm typecheck   # Check TypeScript
pnpm start       # Serve the production build locally
```

## Project structure

| File | Purpose |
| --- | --- |
| `app/page.tsx` | Landing page sections, dashboard preview, and footer |
| `app/content.ts` | Feature, workflow, pricing, and FAQ copy |
| `app/entry.tsx` | Reusable Framer Motion entrance animation |
| `app/plan-button.tsx` | Accessible sample-plan dialog |
| `app/globals.css` | Theme tokens, responsive layouts, and reduced-motion styles |
| `public/leadpilot-mark.svg` | Logo mark exported from Figma |

## Deploy to Vercel

Import this repository, keep the **Next.js** preset and the repository root, then deploy. The pnpm lockfile is committed, and no environment variables are needed.

## Verification

The production build and TypeScript checks passed. Browser checks at **320, 390, 768, and 1440 px** covered horizontal overflow, section links, logo rendering, the pricing dialog, and FAQ toggles.
