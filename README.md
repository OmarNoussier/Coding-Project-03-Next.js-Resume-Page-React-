# Next.js Resume Page

A single-page personal resume built with **Next.js (App Router)** and styled
entirely with **Tailwind CSS** utility classes. The whole resume lives in
`src/app/page.js` and renders at `/`.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- JavaScript (JSX)

## Getting Started

Requires [Node.js](https://nodejs.org/) 18.18+ (or 20+).

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

Other useful scripts:

```bash
npm run build   # create an optimized production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Features (MVP)

- [x] Single-page resume served at `/`
- [x] Content authored as JSX inside `src/app/page.js`
- [x] Semantic HTML landmarks: `<header>`, `<main>`, `<section>`, `<footer>`, `<address>`
- [x] Logical heading hierarchy (`<h1>` for the name, `<h2>` for each section)
- [x] Sections: Summary, Education, Experience, Skills, and Projects
- [x] Styled exclusively with Tailwind CSS utility classes via `className`
- [x] No custom CSS rules in `globals.css` — only the Tailwind import
- [x] Accessible, readable layout at a standard desktop viewport
- [x] Builds, lints, and runs with no errors

## Project Structure

```
.
├─ src/
│  └─ app/
│     ├─ page.js      ← the entire resume (JSX + Tailwind classes)
│     ├─ layout.js    ← root layout + page metadata
│     └─ globals.css  ← Tailwind import only
├─ public/
├─ package.json
└─ README.md
```

## Known Issues / Limitations

- Some details are editable template values marked with `TODO` comments in
  `src/app/page.js` — specifically the USF NetID email, exact dates, employers,
  the LinkedIn URL, and the second project. Replace these with your real
  information before submitting.
- The page uses a single light theme; there is no dark-mode toggle.
