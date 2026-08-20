# Max Sanad — Personal Portfolio

A personal portfolio website for **Max Sanad**, built to present his work, development process, technical toolkit, and contact information in a clean, modern, responsive interface.

> **Version 1.0** — This is the first version of the portfolio and focuses on establishing the core structure, visual identity, and content.

## Overview

The portfolio is built around a simple idea:

**Build to work, not just to look good.**

It presents Max as a web developer and designer, with an emphasis on understanding business goals before moving into design and development.

### Main sections

- **Hero** — Personal introduction, main value proposition, and CTA.
- **Bridge Quote** — Short statement explaining the design philosophy.
- **Featured Work** — Highlights the GameINN website, including the challenge, process, preview, and outcome.
- **The Process** — Six-step workflow from understanding the problem to launch.
- **My Toolkit** — Technologies and tools grouped into Front-end, Back-end, Design & Tools, and CMS & Platforms.
- **About** — Personal introduction, approach, and core principles.
- **Contact** — Social/contact links and freelance CTA.
- **Bridge Footer Quote** — Closing message and project philosophy.
- **Footer** — Branding, copyright, and tagline.

## Tech Stack

### Front-end

- React 19
- Vite
- Tailwind CSS 4
- React Icons

### Development Tools

- JavaScript / JSX
- ESLint
- Git
- GitHub

### Design & Assets

- Figma
- Custom fonts:
  - Clash Display
  - Satoshi
- SVG icons
- WebP / PNG images

## Features

- Responsive layout for desktop and mobile.
- Mobile navigation menu built with React state.
- Smooth scrolling between sections.
- Component-based React structure.
- Custom typography and visual theme.
- Responsive Tailwind CSS utilities.
- Accessible navigation attributes such as `aria-label` and `aria-expanded`.
- External project and social links.
- Portfolio project presentation with challenge, process, and outcome.

## Project Structure

```text
maxsanad/
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.jsx
│   │       └── NavLinks.jsx
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── BridgeFooterQuote.jsx
│   │   ├── BridgeQuote.jsx
│   │   ├── Contact.jsx
│   │   ├── FeaturedWork.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MyToolkit.jsx
│   │   └── TheProcess.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── utilities.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

Make sure you have **Node.js** and **npm** installed.

### Installation

Clone the repository, then install the dependencies:

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will start the local development server and provide a URL in the terminal.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

## Design System

The project uses a custom dark visual system.

### Colors

- Primary: `#242F40`
- Secondary: `#40738C`
- Deep Secondary: `#20414F`
- Highlight: `#5794B2`
- Accent: `#5E9DBD`
- Text: `#FAF9F6`
- Subtext: `#B8C4D0`

### Typography

- **Clash Display** — headings and branding.
- **Satoshi** — body text and supporting content.

The design tokens are defined in `src/styles/global.css`, while reusable Tailwind utilities such as `container`, `section`, `heading`, and `paragraph` are defined in `src/styles/utilities.css`.

## Featured Project

### GameINN Website

The portfolio currently highlights the **GameINN Station** website.

The project is presented around three points:

1. **Challenge** — Give a real gaming café an online presence and turn visitors into potential customers.
2. **Process** — Build the website from scratch with responsive navigation, a booking CTA, and a complete visual identity.
3. **Outcome** — Give GameINN a website that represents the business and helps visitors move toward booking.

**Live Demo:** https://gameinn.pages.dev

## Version 1 Scope

This version intentionally focuses on the portfolio's foundation:

- Core page structure
- Personal branding
- Responsive UI
- Portfolio project presentation
- Process presentation
- Technology/toolkit presentation
- About section
- Contact CTA
- Mobile navigation

There is currently no backend, database, authentication system, CMS integration, or dynamic project management system in this version.

## Known V1 Items

Some links/content are placeholders or intentionally simple in this first version:

- Instagram currently points to `#`.
- The GitHub project button currently points to the GitHub profile rather than a specific repository.
- Contact is handled through email/social links rather than a backend contact form.
- Portfolio content is currently hard-coded in React components.

These are suitable areas for future versions.

## Future Improvements

Possible directions for V2 and beyond:

- Add more portfolio projects.
- Move project/content data into reusable data structures or a CMS.
- Add dedicated project pages.
- Add a real contact form with backend/email handling.
- Improve SEO metadata and Open Graph information.
- Add stronger accessibility and performance auditing.
- Add animations where they improve the user experience.
- Add analytics.
- Improve deployment and production configuration.
- Replace placeholder social links with real destinations.

## Author

**Max Sanad**

Web Developer & Designer

- GitHub: https://github.com/max-sanad
- LinkedIn: https://www.linkedin.com/in/mahmodsanad/
- Email: maxxsanad@gmail.com

---

**Built to work. Not just to look good.**
