# Furniture Company Profile Website (Next.js 16)

Production-ready single-page company profile website for a furniture manufacturer and wooden packaging solutions supplier.

## Tech Stack

- Next.js 16+ (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- `next/font/google` (Playfair Display + Inter)

## Project Structure

```text
/app
  layout.tsx
  page.tsx
/components
  Navbar.tsx
  Hero.tsx
  About.tsx
  Products.tsx
  Manufacturing.tsx
  Clients.tsx
  Sustainability.tsx
  Contact.tsx
  Footer.tsx
  Primitives.tsx
/lib
  data.ts
/types
  company-profile.ts
/public
  /data
    data.json
README.md
```

## Setup

```bash
npm install
npm run dev
```

Build and lint checks:

```bash
npm run lint
npm run build
```

## Content Source

All page content is served from:

- `public/data/data.json`

You can add/remove list items, modify stats, or update labels without changing component code.

## Placeholder Replacement Checklist (Before Publishing)

Replace all highlighted values in `public/data/data.json`:

- `[Your Company Name]`
- `[Year]` (founded year)
- `[City, State/Country]`
- `[Private Limited / Partnership / Proprietorship]`
- `[Your Website URL]`
- `[Full Address]`
- `[Contact Number]`
- `[Email Address]`
- `[Factory size, location, technology]`
- `[ISO / Quality Certifications]`
- `[Revenue Figure]`
- `[Client Name 1]`
- `[Client Name 2]`
- `[Client Name 3]`
- Milestones:
  - `[Year]`
  - `[Achievement/Certification/Notable Project]`

## Form Integration Note

The contact form includes frontend validation and success messaging. It is ready to be connected to your backend/API endpoint.
