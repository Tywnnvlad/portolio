# gcal.dev — Developer Portfolio

Personal full-stack developer portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

**Live Site:** [gcal.dev](https://gcal.dev)

## Features

- **Animated Space Background** — Custom starfield and moon backdrop (`app/components/space-background.tsx`)
- **Projects Showcase** — Card grid linking to GitHub repositories with tech tags (`app/components/project-card.tsx`)
- **Tech Stack** — Categorized Frontend, Backend, DevOps, and Tools overview (`app/components/tech-stack.tsx`)
- **Contact Form** — Resend-backed `#contact` form with validation, honeypot spam filtering, and per-IP rate limiting (`app/components/contact-form.tsx`, `app/actions.ts`)
- **Resume Viewer & Download** — Header dropdown with direct PDF download and a dedicated `/resume` online PDF viewer (`app/resume/page.tsx`)
- **Analytics** — Integrated with `@vercel/analytics`

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- **UI & Styling:** [React 19](https://react.dev), [TypeScript 5](https://www.typescriptlang.org), [Tailwind CSS v4](https://tailwindcss.com), [Lucide Icons](https://lucide.dev), `next-themes`
- **Email:** [Resend](https://resend.com) (`resend`)
- **Fonts:** `Inter` via `next/font/google`
- **Linting:** ESLint 9 (flat config with `eslint-config-next`)
- **Deployment:** [Vercel](https://vercel.com)

## Project Structure

```text
├── app/
│   ├── components/         # Page-specific components (ContactForm, ProjectCard, TechStack, SpaceBackground)
│   ├── resume/             # /resume route with embedded PDF viewer
│   ├── actions.ts          # Server Actions (Resend contact form & resume interaction tracking)
│   ├── globals.css         # Tailwind CSS v4 theme and base styles
│   ├── layout.tsx          # Root layout, Inter font, ThemeProvider, Vercel Analytics
│   └── page.tsx            # Home page
├── components/
│   ├── ui/                 # Reusable UI primitives (Button, Card, Input, Textarea)
│   └── theme-provider.tsx  # next-themes wrapper
├── lib/
│   └── utils.ts            # Tailwind class merging helper (cn)
├── public/
│   └── resume.pdf          # Resume served for download and /resume viewer
└── .env.example            # Environment variable template
```

## Getting Started

### Prerequisites

- **Node.js** `>= 20.9`
- **npm**

### Environment Variables

Copy `.env.example` to `.env.local` for local development, and replace the `RESEND_API_KEY` placeholder with a valid Resend API key (and configure the same variables in Vercel):

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `RESEND_API_KEY` | Yes | — | Resend API key used by `submitContactForm` |
| `RESEND_FROM_EMAIL` | No | `gcal.dev Contact <contact@gcal.dev>` | Verified sender address in Resend |
| `CONTACT_TO_EMAIL` | No | `gcal@gcal.dev` | Destination inbox for contact form submissions |

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server (Turbopack) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the repository |

## Updating the Resume

Replace `public/resume.pdf` with the updated PDF file. Both the **Download PDF** action in the header and the `/resume` online viewer serve this file automatically.

## Contact

- **Website:** [gcal.dev](https://gcal.dev)
- **GitHub:** [github.com/Tywnnvlad](https://github.com/Tywnnvlad)
- **LinkedIn:** [linkedin.com/in/gcaldev](https://www.linkedin.com/in/gcaldev/)
- **Email:** [gcal@gcal.dev](mailto:gcal@gcal.dev)
