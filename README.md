# Northbridge Web Studio

A dark-mode-first portfolio and business website for **Northbridge Web Studio**, built with TypeScript and Vite. Designed with an editorial aesthetic, emerald accents, and modular content configuration so studio copy, services, and case studies can be updated from a single file.

## Features

- **Editorial Theme & Persistence**: Dark-mode-first layout with emerald accents and a persistent light/dark theme toggle.
- **Responsive Navigation**: Sticky header with smooth scrolling and a mobile navigation drawer.
- **Conversion-Focused Hero**: Clear positioning paired with studio trust metrics and primary calls to action.
- **Filterable Portfolio**: Project showcase with category filtering and keyboard-accessible case study modals.
- **Services & Pricing**: Three pricing tiers wired directly into the project inquiry form.
- **Process & Credibility**: Four-step workflow timeline, founder bio, tech stack grid, and client testimonials.
- **Project Inquiry Form**: Client-side validation, submission confirmation state, and one-click email copy.
- **Modular Content & Testing**: Centralized site configuration and unit tests for core logic and build verification.

## Tech Stack

- **TypeScript**
- **Vite**
- **HTML & CSS**

## Project Structure

```text
Northbridge/
├── src/
│   └── data/
│       └── siteConfig.ts   # Studio copy, contact details, links, services, and case studies
├── .env.example            # Example environment variables
├── index.html              # Application entry HTML
├── metadata.json           # Project metadata
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build configuration

```

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (LTS recommended)
* npm

### Installation

1. Clone the repository:
```bash
git clone [https://github.com/Emi39/Northbridge.git](https://github.com/Emi39/Northbridge.git)
cd Northbridge

```


2. Install dependencies:
```bash
npm install

```


3. Set up environment variables (if needed):
```bash
cp .env.example .env

```


4. Start the development server:
```bash
npm run dev

```



## Scripts

```bash
# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run unit tests
npm test

```

## Customization

All studio copy, contact details, navigation links, services, pricing tiers, and portfolio case studies are managed in:

```text
src/data/siteConfig.ts

```

Edit this file to swap in your own brand details, project screenshots, and links without touching layout components.

## License

This project is open source. Add a `LICENSE` file to specify your preferred license (such as MIT).

```

Before committing it via GitHub's **Add a README** button, double-check `package.json` to make sure the `npm test` and `npm run preview` script names match what's configured in your repo—and once you deploy the site, you can drop a live link and screenshot right under the title[cite: 2].

```
