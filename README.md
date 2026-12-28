# Muhammad Fauzan — Portfolio

A personal portfolio website showcasing my experience, skills, certificates, and web development projects. Built with Next.js and designed with interactive components, animations, and light and dark themes.

## Features

- Introduction, about, skills, career timeline, and certificates sections.
- Projects grouped into interactive folders, with expandable cards for project details, technology stacks, and available links.
- Contact form that sends messages through Resend.
- Responsive layout and light/dark theme support.

## Tech stack

- **Framework:** Next.js App Router and React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation and UI:** Motion, Radix UI, and Lucide icons
- **Email:** Resend API

## Getting started

Install the dependencies:

```bash
npm install
```

Copy `.env.example` to `.env.local` and configure the variables you need. To enable the contact form, set `RESEND_API_KEY` and configure the recipient and sender addresses:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL="Portfolio Contact <you@your-verified-domain.com>"
```

The default sender in `.env.example` uses Resend's testing address. Configure a verified sender/domain in Resend when needed. The example file also includes Supabase variables for the Supabase client. Optionally, set `NEXT_PUBLIC_SITE_URL` to your deployed URL for the site's metadata; it defaults to `https://portfolio-fauzanmuh.vercel.app/`.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:9090](http://localhost:9090).

## Scripts

```bash
npm run dev    # Start the development server on port 9090
npm run build  # Build for production
npm run start  # Start the production server on port 9090
```

## Project structure

```text
src/
  app/
    api/contact/route.ts  # Contact form API
    css/                  # Global styles
    layout.tsx            # Root layout and metadata
    page.tsx              # Portfolio sections
  components/             # Portfolio sections and UI components
  hooks/                  # Shared React hooks
  lib/                    # Utilities, stores, and Supabase client
public/assets/            # Images and other static assets
```

Project entries are maintained in `src/components/Projects.tsx`; project screenshots are in `public/assets/projects/`.

## Contact

- Email: [mufauzan18@gmail.com](mailto:mufauzan18@gmail.com)
- GitHub: [@fauzanmuh](https://github.com/fauzanmuh)
- LinkedIn: [Muhammad Fauzan](https://www.linkedin.com/in/fauzanmuh/)
