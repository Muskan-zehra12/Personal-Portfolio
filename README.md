# Muskan Zehra Portfolio

Premium recruiter-focused portfolio for Muskan Zehra, an AI Engineer and Software Developer based in Karachi, Pakistan.

## Tech Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Three.js with React Three Fiber and Drei
- Lucide React
- ESLint

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` for local development.

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=
GITHUB_TOKEN=
NEXT_PUBLIC_SITE_URL=
```

- `RESEND_API_KEY`: optional. Enables the contact form to send email through Resend.
- `CONTACT_TO_EMAIL`: optional. Destination inbox for contact messages.
- `GITHUB_TOKEN`: optional. Increases GitHub API limits for repository metadata fetching. Never expose it to the client.
- `NEXT_PUBLIC_SITE_URL`: production URL used for metadata, sitemap, robots, and schema.

The app still builds when email variables are missing. The contact API returns a graceful fallback message instead of crashing.

## Content Editing

Personal and project content is centralized:

- `data/portfolio.ts`: owner profile, navigation, stats, skills, experience, education, certifications, resume status.
- `data/projects.ts`: project cards and case-study content.
- `types/portfolio.ts`: strict content types.

Do not add unverified company names, dates, metrics, clients, awards, testimonials, or certifications. Confirm details first, then update the data files.

## Resume

No verified resume PDF is currently included. To enable the download button:

1. Add a real resume at `public/resume.pdf`.
2. Set `resume.available` to `true` in `data/portfolio.ts`.

## Contact Form

The form posts to `app/api/contact/route.ts`.

It includes:

- Server-side validation
- Character limits
- Honeypot spam field
- Loading, success, and error states
- Graceful fallback when Resend is not configured

## GitHub Metadata

`lib/github.ts` fetches public repository metadata server-side and uses local typed data as fallback. API failures do not break the site.

## Deployment on Vercel

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Set the framework preset to Next.js.
4. Add environment variables as needed.
5. Deploy.

Recommended production variable:

```bash
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
```

## Quality Checks

Before deployment:

```bash
npm run lint
npm run build
```

## Accessibility and Performance

- Server Components are used by default.
- The Three.js scene is a Client Component and is dynamically loaded with SSR disabled.
- The 3D hero has a CSS fallback, reduced-motion handling, low-power/mobile fallback, capped DPR, and no external models or textures.
- Navigation includes a skip link, keyboard focus states, mobile drawer, scroll progress, section tracking, and command menu.
- The site includes sitemap, robots, manifest, Open Graph image, Twitter image, and JSON-LD schema.
