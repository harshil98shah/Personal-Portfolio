# Harshil Shah — Personal Portfolio

A responsive personal portfolio for Harshil Shah, built with Next.js, React, TypeScript, and Tailwind CSS.

## Technology

- Next.js 16.5.3 with the App Router
- React 19.3.1
- TypeScript 6.0.3
- Tailwind CSS 4.3.5
- Lucide React
- Vercel Analytics and Speed Insights

## Routes

| Route | Purpose |
|---|---|
| `/` | Introduction, experience, featured projects, and skills |
| `/projects` | Compact project bento grid and project previews |
| `/about` | Personal values, education, certifications, languages, toolkit, and experience |
| `/contact` | Email, phone, location, and availability |

## Project Structure

```text
Personal-Portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── about/page.tsx
│   │   ├── projects/page.tsx
│   │   └── contact/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── sections/
│   │   └── ui/
│   ├── content/
│   │   └── projects.ts
│   └── lib/
│       └── utils.ts
├── public/
│   ├── assets/projects/
│   ├── harshilShahResume.pdf
│   └── profile.jpg
├── .claude/
│   └── designs/
│       └── PROJECT_UNDERSTANDING.md
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Features

- Automatic light and dark themes based on the operating system preference
- Responsive desktop, tablet, and mobile navigation
- Bento-style project showcase with uniform project imagery
- EZDoor, MyDoor 3.0, WebGen 3.0, AAOS, and HDDC Refresh project listings
- Resume-aligned experience, education, certifications, and technical skills
- Live-project links, downloadable resume, social profiles, and contact actions
- Branded SVG favicon and Apple touch icon
- Static route metadata, sitemap, Vercel Analytics, and Speed Insights

## Local Development

Requirements:

- Node.js 20.9 or newer
- npm or pnpm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Start the production server
npm run lint     # Run ESLint
```

## Updating Content

### Projects

Edit `src/content/projects.ts`. Each project supports:

- `title`
- `description`
- `technologies`
- `image` (optional static import)
- `liveUrl` (optional external URL)

Project screenshots belong in `public/assets/projects/`.

### Personal Information

- Profile image: `public/profile.jpg`
- Resume: `public/harshilShahResume.pdf`
- Contact details: `src/app/contact/page.tsx`
- Social links: `src/components/navigation/SocialsMenu.tsx`
- Experience: `src/components/sections/Experience.tsx`
- Skills: `src/components/sections/Skils.tsx`
- Education and certifications: `src/app/about/page.tsx`

## Theme and Styling

The light and dark themes follow `prefers-color-scheme`. Theme tokens and global styles are defined in `src/app/globals.css`, while Tailwind configuration remains in `tailwind.config.ts`.

## Production Build

```bash
npm run build
npm run start
```

The app can be deployed on Vercel or any Node-compatible Next.js hosting platform.

## Contact

- Email: `harshil98shah@gmail.com`
- Phone: `+91 95860 95789`
- LinkedIn: https://linkedin.com/in/harshil-98-shah
- GitHub: https://github.com/shahharshil123
