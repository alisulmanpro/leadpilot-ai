# LeadPilot AI

A responsive landing-page demo for a fictional B2B lead generation and outreach workspace. Based on the [LeadPilot AI Figma design](https://www.figma.com/design/CWHCuqc0jpiTiXlejghTz6).

Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and pnpm. The dashboard is a preview with labeled sample data. Plans are illustrative; there’s no billing, authentication or live AI or email integration.

## Run locally

Requires Node.js 22+ and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.

```sh
pnpm build
pnpm typecheck
pnpm start
```

Vercel: import the repository, use the Next.js preset and the repository root, and leave environment variables empty. The project declares pnpm in `package.json` and includes a lockfile.
