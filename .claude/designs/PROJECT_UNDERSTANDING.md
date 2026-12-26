# Personal Portfolio - Project Understanding

## 1. Project Overview

This repository is a personal portfolio for **Harshil Shah**, presented as a polished frontend developer website. It advertises professional experience, technical skills, featured work, and contact information.

The implementation is a **Next.js 16 application using the App Router**, React 19, and TypeScript. Tailwind CSS provides the styling system. The site is primarily informational and contains no database, authentication, CMS, API route, or contact form submission flow.

Although the working directory name is `Personal-Portfolio`, this is a React/Next.js app rather than an Angular app. The page content is Angular-focused because Harshil's professional stack includes Angular.

## 2. Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16.5.3 (App Router) |
| UI library | React 19.3.1 |
| Language | TypeScript 6.0.3 |
| Styling | Tailwind CSS 4.3.5 |
| Icons | Lucide React |
| Animation utilities | `tailwindcss-animate` |
| Marquee | `react-fast-marquee` |
| Class utilities | `clsx`, `tailwind-merge`, `class-variance-authority` |
| Analytics | Vercel Analytics and Speed Insights |
| Image handling | Next.js `next/image` |
| Package managers | npm and pnpm lockfiles are both present |
| Deployment | Vercel-compatible; live site and sitemap point to Netlify |

## 3. Directory Structure

```text
Personal-Portfolio/
├── public/
│   ├── assets/projects/       # Project preview images
│   ├── icon/                  # Small SVG assets
│   ├── harshilShahResume.pdf  # Downloadable resume
│   └── profile.jpg            # Shared profile image
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root application layout
│   │   ├── globals.css        # Tailwind entry and global CSS
│   │   ├── page.tsx           # Home route
│   │   ├── about/page.tsx     # About route
│   │   ├── projects/page.tsx  # Projects route
│   │   └── contact/page.tsx   # Contact route
│   ├── components/
│   │   ├── layout/           # Header and footer
│   │   ├── navigation/       # Desktop and mobile navigation
│   │   ├── sections/         # Page-level content sections
│   │   └── ui/               # Reusable interface controls
│   └── content/
│       └── projects.ts        # Typed project collection
├── utils/
│   └── analytics.js           # Legacy ReactGA helpers
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── components.json
├── sitemap.xml
├── package.json
├── package-lock.json
└── pnpm-lock.yaml
```

## 4. Application Routing

Next.js derives routes from folders under `src/app`.

| Route | File | Purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | Personal introduction, experience, featured projects, and skills |
| `/about` | `src/app/about/page.tsx` | Professional values, location/stack section, and experience |
| `/projects` | `src/app/projects/page.tsx` | Project statistics and full project showcase |
| `/contact` | `src/app/contact/page.tsx` | Email, phone, location, and profile summary |

All four routes export route-level Next.js `Metadata` for title, description, and keywords. `viewport` and `themeColor` are exported through the dedicated `Viewport` API.

## 5. Layout and Rendering Model

`src/app/layout.tsx` is the root layout. It:

- Applies `src/app/globals.css`.
- Renders the fixed `Header`.
- Renders fixed scroll controls.
- Renders the current route's children.
- Renders the `Footer`.
- Loads Vercel Speed Insights and Vercel Analytics.

The app has mixed Server and Client components:

- The route pages and root layout are server components unless explicitly marked otherwise.
- `Header`, `Menubar`, `ScrollingUpButton`, `Myplace`, `ProjectBanner`, and `MyProjects` contain or are marked as client components where browser APIs or interactive libraries are used.
- Static and data-driven sections are rendered from shared component and data modules.

No application-wide state library or React Context provider is currently used.

## 6. Shared Components

### Header

`src/components/layout/Header.tsx`

- Displays the fixed top navigation and "Harshil Shah" brand link.
- Uses `usePathname()` to highlight the active route.
- Provides desktop navigation through `Menubar`.
- Provides a mobile/tablet menu toggled with Lucide icons.
- Closes the mobile menu after route changes or outside clicks.
- Renders a circular contact link containing a remote Framer SVG image.

### Menubar

`src/components/navigation/Menubar.tsx`

- Shared navigation list used by the desktop header and footer.
- Supports an optional contact item through `isContactVisible`.
- Applies active-route text styling using `usePathname()`.

### Footer

`src/components/layout/Footer.tsx`

- Displays navigation, social links, a contact CTA, resume download, and copyright text.
- Uses a two-column responsive layout.

### SocialsMenu

`src/components/navigation/SocialsMenu.tsx`

- Provides LinkedIn and GitHub links.
- Opens external profiles in a new browser tab.

### ScrollingUpButton

`src/components/ui/ScrollingUpButton.tsx`

- Adds fixed scroll-down and scroll-up controls.
- Shows scroll-up after the viewport height is exceeded.
- Scrolls smoothly to the top or approximately 90 percent of the viewport.

### Experience

`src/components/sections/Experience.tsx`

- Displays three employment records:
  - Evoke Technologies - Senior Front End Developer - Dec 2021 to Present
  - VedikIn Solutions - Web Developer - Apr 2021 to Nov 2021
  - Uplers - Junior WordPress Developer - Jan 2020 to Mar 2021
- Includes company links, locations, technologies, responsibilities, and achievement highlights.
- Repeats a card layout manually rather than using a typed experience data collection.

### Skils

`src/components/sections/Skils.tsx`

- Displays Web Design, Frontend, and Soft Skills categories.
- The filename and component name are intentionally preserved as `Skils`; it is a typo rather than a separate feature.

### ProjectBanner

`src/components/sections/ProjectBanner.tsx`

- Takes the first three records from `projectData`.
- Renders featured project cards on the home page.
- Links to the complete `/projects` route.

### MyProjects

`src/components/sections/MyProjects.tsx`

- Renders the complete project collection as a two-column responsive grid.
- Displays project numbers, images, descriptions, and technology tags.

### Myplace

`src/components/sections/Myplace.tsx`

- Renders an animated technology/soft-skills marquee using `react-fast-marquee`.
- Embeds a Google Maps iframe for Hyderabad, India.

### Utility

`src/lib/utils.ts`

- Exposes `cn()` to merge Tailwind classes with `clsx` and `tailwind-merge`.

## 7. Data Model

`src/content/projects.ts` is the single typed project data source.

Each record contains:

- `image`: a statically imported image
- `title`: project name
- `description`: project summary
- `technologies`: string array

Current projects:

| Project | Main technologies |
|---|---|
| MyDoor3.0 | Angular 16, TypeScript, HTML/CSS, NgRx, REST APIs |
| WebGen3.0 | Angular 13, TypeScript, HTML/CSS, NgRx, REST APIs |
| AAOS | HTML, CSS, Bootstrap, JavaScript, responsive design |
| EZDoor | Angular 16.2.4, TypeScript, RxJS, Bootstrap 5.1.3, Google Maps |
| HDDC Refresh | Angular 16, TypeScript, SCSS, Bootstrap, NgRx, REST APIs |

Both project components consume this array, keeping their project content synchronized.

## 8. Page Composition

### Home `/`

- Hero with profile image and introduction.
- Direct contact and resume actions.
- `Experience`
- `ProjectBanner`
- `Skils`

### About `/about`

- Personal statement and four value cards.
- `Myplace`
- `Experience`

### Projects `/projects`

- Portfolio heading and three summary statistics.
- `MyProjects`

### Contact `/contact`

- Contact heading and profile image.
- `mailto:` email action.
- `tel:` phone action.
- Static Hyderabad, India location.

## 9. Styling and Design System

- Tailwind CSS is the primary styling system.
- Responsive breakpoints are used consistently through `sm`, `md`, `lg`, and `xl`-style utilities.
- The visual theme is predominantly white, gray, and purple.
- Purple is the primary accent color.
- Rounded cards, shadows, gradients, hover translation, image zoom, and pulse/bounce animations create the main visual style.
- `globals.css` only initializes Tailwind base, components, and utilities plus a radius CSS variable.
- `tailwind.config.ts` enables class-based dark mode but no custom dark-mode UI is implemented.
- `tailwindcss-animate` is registered as a Tailwind plugin.
- Custom animation classes referenced in many components, such as `animate-fade-in-up`, are not defined in the inspected source or Tailwind configuration.
- The portfolio follows the operating system preference through `prefers-color-scheme`.
- Dark mode uses navy surfaces and pale text; light mode uses the warm off-white and charcoal palette.
- No theme toggle or persistent theme preference is used.

## 10. Assets and External Resources

Public assets:

- `public/profile.jpg`
- `public/harshilShahResume.pdf`
- `public/assets/projects/mydoor.png`
- `public/assets/projects/webgen.png`
- `public/assets/projects/aaos.png`
- `public/icon/upArrow.svg`

External resources:

- Profile data and resume links use Harshil's personal URLs.
- The contact button loads an SVG from `framerusercontent.com`.
- `Myplace` embeds Google Maps.
- Social links point to LinkedIn and GitHub.
- Company links point to Evoke Technologies, VedikIn, and Uplers.
- Resume links point to the Netlify-hosted public PDF rather than a relative Next.js URL.
- Vercel Analytics and Speed Insights are included by the root layout.

## 11. SEO and Discovery

- The root, about, projects, and contact pages define metadata.
- `sitemap.xml` explicitly lists all public routes.
- Route descriptions, titles, and keywords are configured.
- `robots` is set to `index, follow`.
- The live domain used in metadata links and the sitemap is `https://harshil-98-shah.netlify.app`.
- No dynamic sitemap or `robots.txt` implementation exists.
- Next.js static generation successfully prerenders all four application routes.

## 12. Setup and Commands

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

Available scripts:

```text
npm run dev    # Start Next.js development server
npm run build  # Create an optimized production build
npm run start  # Start a built production server
npm run lint   # Next lint command
```

The package declares Next.js 16 and React 19.

## 13. Build and Validation Notes

A production build was verified successfully after restoring dependencies.

- All application routes compile.
- The build reports all primary routes as statically prerendered.
- The build emits warnings for `viewport` and `themeColor` fields being placed inside `Metadata`.
- There are no test scripts or test directories in the repository.
- `npm run lint` uses ESLint directly because `next lint` is removed in Next.js 16; no dedicated test suite is configured.
- The dependency install reported known audit findings. This guide does not imply that upgrades or security fixes are required for the requested documentation task.

## 14. Maintenance Guide

### Add or edit projects

Update `src/content/projects.ts`. Both `ProjectBanner` and `MyProjects` will consume the updated array.

### Update resume

Replace `public/harshilShahResume.pdf` and verify all resume URLs. Some links use a Netlify absolute URL; changing hosts requires updating those links.

### Update profile image

Replace `public/profile.jpg`. It is statically imported in the home and contact routes.

### Update social links

Edit `src/components/navigation/SocialsMenu.tsx`.

### Update navigation

Edit `src/components/navigation/Menubar.tsx` and `src/components/layout/Header.tsx`.

### Update employment history

Edit `src/components/sections/Experience.tsx`.

### Update skills

Edit the `groups` array in `src/components/sections/Skils.tsx`.

### Update contact details

Edit the `mailto:`, `tel:`, and location values in `src/app/contact/page.tsx`.

## 15. Important Implementation Notes

- The app is mainly presentational; it has no backend or form persistence.
- EZDoor has a configured live-site action; projects without `liveUrl` render without an external link.
- The Google Maps iframe requires network access.
- The legacy `utils/analytics.js` uses ReactGA but is not imported into the active Next.js layout; analytics are currently handled by Vercel packages.
- The experience section is not data-driven.
- The route statistics such as 12+ projects, 8+ technologies, and 6+ years are hard-coded.
- Several component names and copied values use title-cased or inconsistent naming, but they do not affect the build.
- ESLint 9 is used for compatibility with Next.js 16's bundled plugins. The latest ESLint 10 release is currently outside the plugin peer ranges.
- The README is broader than the implementation and includes some claims or structures that should be rechecked against the actual code.
