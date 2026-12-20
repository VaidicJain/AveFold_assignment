# Vaidic Jain — Engineering Profile

A responsive personal profile card built with Next.js App Router, TypeScript and Tailwind CSS. It includes animated ASCII portraits, light and dark themes, a cycling role title, skill and project lists, profile links, resume download and email copying.

## Live demo

Open the [Vaidic Jain profile card](https://avefoldassignment-gamma.vercel.app/) on Vercel to view the deployed app.

## Requirements

- Node.js 20.9 or newer with npm
- Chrome for the optional browser checks

## Local setup

Open a terminal in the project root, where `package.json` is located. On Windows PowerShell, for example, run

```powershell
Set-Location "D:\Vaidic\AveFold Assignment"
npm ci
npm run dev
```

Open http://localhost:3000. Changes to the source files appear automatically during development. Press Ctrl+C to stop the server.

If PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm` in the commands.

To use another port, run

```sh
npm run dev -- --port 3001
```

Then open http://localhost:3001.

## Production build

```sh
npm run build
npm start
```

The production server opens on http://localhost:3000 by default. To choose another port, use `npm start -- --port 3001`.

## Features

- **Theme toggle** follows the system preference on the first visit and saves the selected theme in local storage. A small script sets the theme before the first paint.
- **Animated portrait** uses the exact stored text for each theme, with CSS gradients, scanlines and subtle movement.
- **Role title** types and deletes the three role names in a repeating cycle.
- **Skills and projects** are rendered from the profile data file.
- **GitHub and LinkedIn** open in a new tab.
- **Download Resume** downloads the PDF from `public/`.
- **Copy Email** copies the configured address and shows a brief status message. A temporary text area provides a fallback when the clipboard API is unavailable.
- **Accessibility** includes keyboard focus indicators, descriptive button labels, a live status message and reduced-motion support. The panels stack on narrow screens.

## Project structure

```text
.
├── public/
│   └── Vaidic_Jain_Resume.pdf
├── scripts/
│   └── browser-check.mjs
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── data/
│   │   ├── asciiPortrait.ts
│   │   └── profile.ts
│   └── hooks/
├── package.json
└── package-lock.json
```

The App Router layout contains metadata and the initial theme script. Components compose the card, hooks manage interactive behavior, and global CSS contains theme variables and animations.

## Customization

- Edit `src/data/profile.ts` to change the name, role titles, experience, skills, projects, email and social links.
- Replace `public/Vaidic_Jain_Resume.pdf` to update the resume. If you rename it, also update `resume` and `resumeName` in the profile data.
- Edit `src/app/globals.css` to adjust theme colors, animation timing and responsive styles.
- The two portrait versions live in `src/data/asciiPortrait.ts`.

No environment variables or external services are required to run the app locally.

## Quality checks

```sh
npm run lint
npm run typecheck
npm run build
npm run test:browser
```

The browser check requires a production build and installed Chrome. It starts a server on port 3210, checks both themes at 320, 375, 768, 1024 and 1440px, and tests theme persistence, clipboard fallback, download, keyboard navigation, typing and reduced motion. Screenshots are saved in `test-results/`. Profile link navigation is intercepted during tests.

To use another Chromium executable on Windows, set its path before running the browser check

```powershell
$env:CHROME_PATH = "C:\Path\To\chrome.exe"
npm run test:browser
```

## Troubleshooting

- **Port already in use** — select a different development port using the command above.
- **Dependencies missing** — run `npm ci` from the project root.
- **Clipboard unavailable** — use localhost for development. The browser may restrict clipboard access, in which case the app tries its fallback.
- **Browser check cannot start** — install Chrome, check `CHROME_PATH`, and make sure port 3210 is free.
- **Resume download fails** — confirm the PDF exists in `public/` and its name matches the profile data.

