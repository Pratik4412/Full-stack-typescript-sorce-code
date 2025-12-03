This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# AI UI Prototype

## Live demo

(Deploy to Vercel/Netlify and paste the URL here)

---

## Research

### Platforms Reviewed

1. **OpenAI Playground** — Real-time prompt testing, model switching, and adjustable parameters (temperature, max tokens).
2. **Hugging Face Spaces** — Community-hosted model demos with quick iteration and code-embedding.
3. **Anthropic Claude UI** — Minimal chat-focused interface with conversation management and helpful safety UI.
4. **Microsoft Copilot Lab** — Task-driven UI with tool integrations and step-by-step flows.

### Selected Core Features (combined into this prototype)

- Model Selector
- Prompt Template Manager (save/load templates)
- Parameters Panel (temperature, max tokens)
- Chat/Output Area with copy & download
- Theme toggle (light/dark) persisted in localStorage
- Keyboard-accessible components with ARIA labels

---

## Design

### Figma file

(Insert Figma public link or screenshots)

### Tailwind token mapping

- Primary: `#6366F1` → `bg-primary` / `text-primary`
- Background Light: `#F9FAFB` → `bg-bgLight`
- Background Dark: `#0F172A` → `bg-slate-900`
- Spacing base: 8px → `p-2`, `p-3`, `gap-2`
- Typography: Inter (Headings: `text-lg font-semibold`, Body: `text-sm`)

### How mockup maps to code

- Left sidebar → `aside` with `ModelSelector` + `ThemeToggle`
- Center → `PromptEditor` + `ChatArea`
- Right → `ParametersPanel` + quick actions
- Buttons use `components/ui/Button.tsx`
- Focus states implemented via CSS `:focus-visible`

---

## Development

### Tech stack

- Next.js (App Router)
- React 18, TypeScript (strict)
- Tailwind CSS
- Storybook for component development

### Mock API

- `GET /apiResponce/models` → reads from `data/models.json`
- `GET /apiResponce/templates` → reads from `data/templates.json`

### Known limitations

- Responses are mocked (no real AI backend). Replace with real API call where appropriate.
- Templates saved in localStorage (demo). For full product, persist to server.
- Session state is minimal — consider improving with proper global store (Zustand/Redux) for multi-component communication.

---

## Run locally

1. `npm install`
2. `npm run dev` (Next website)
3. `npm run storybook` (Storybook UI)

---

## Files of interest

- `app/page.tsx` — main layout & wiring
- `components/` — core UI components
- `.storybook/` & `stories/` — Storybook stories
