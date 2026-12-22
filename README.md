# SkillKwiz UI Assignment

A Next.js (App Router) web application for **SkillKwiz** — a skill assessment platform UI.  
This repository contains the updated UI/functional fixes implemented for the assignment.

## Live Demo

- **Hosted URL:** https://skillkwiz-assignment-seven.vercel.app/

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Lucide Icons**

## Features / Pages

- **Home (`/`)**
  - Hero banner carousel (4 slides)
  - Skill/authentication section
  - Why Choose SkillKwiz section
  - Testimonials section
  - Login/Signup section with video thumbnail + play
- **About (`/about`)**
  - Company/about content sections
  - Video section with thumbnail/poster
- **Services (`/services`)**
  - Login/registration flow (employee/employer)
  - Assessment scheduling flow
  - Candidate list with **View Report** download (dummy report)
- **Blog (`/blog`)**
  - Blog cards/content layout
- **Auth helper pages**
  - Forgot Password (`/forgot-password`)
  - Sign Up (`/signup`)

## Key Changes Implemented

- Fixed header/logo visibility with a clean white dashboard-style navigation bar.
- Updated home hero banner to a 4-slide carousel and fixed header overlap/spacing issues.
- Fixed animation/image visibility issues (Authenticate Skills / Why Choose sections).
- Fixed video thumbnail/play behavior (centered play button and playable video).
- Fixed navigation behavior:
  - **Forgot Password** and **Sign Up** links navigate to proper pages.
- Restricted file download behavior to the Services flow:
  - **View Report** downloads a dummy PDF (`public/sample-report.pdf`).
- Added Thank You popup/modal feedback for submission flows.
- Fixed duplicate/spacing/layout issues and improved responsiveness.

## Getting Started (Local)

### 1. Install dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Run development server
```bash
npm run dev
```

Open http://localhost:3000

### 3. Build for production
```bash
npm run build
npm run start
```

## Deployment

Deployed on **Vercel**.

If deploying manually with Vercel CLI:
```bash
npm install -g vercel
vercel login
vercel --prod
```

## Notes

- `.npmrc` includes `legacy-peer-deps=true` to handle a peer dependency conflict during install.
- The “View Report” action downloads a sample PDF for demo/assignment purposes.
