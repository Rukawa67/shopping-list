# Shopping List

A mobile-friendly shopping list app that stores everything in the browser.

Production domain: <https://sl.alianzagyc.com>

## Features

- Create, rename and delete multiple shopping lists
- Add, edit and delete items, with an optional quantity
- Mark items as found
- Mark a whole list as purchased, then reopen it or shop it again
- Data persisted in `localStorage` and synced between open tabs
- Available in English, Spanish and Portuguese
- Light and dark themes

## Stack

React, TypeScript, Vite, Tailwind CSS and Google Fonts (Baloo 2 and Quicksand).

## Development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # local dev server
npm run test      # unit tests
npm run lint      # lint
npm run build     # type-check and build into dist/
npm run preview   # serve the production build
```

## Continuous integration

GitHub Actions runs lint, tests and the production build on every pull request
targeting `main`, and on every push to `main`. The workflow is in
`.github/workflows/ci.yml`.

## Languages

The interface follows the browser's language preferences: the first supported
entry wins, falling back to English. Dates use the matching regional format.
List and item names are shown exactly as typed.

All text lives in `src/i18n.ts`. To change or add a translation, edit that file;
the build fails if a language is missing a message.

## Themes

The app follows the device's light or dark setting until the user picks a theme
with the button in the header; that choice is then remembered in the browser.

Colors are defined by role in `src/index.css`, with the dark theme overriding the
same variables, so components don't need `dark:` variants.

## Project structure

```
src/
  components/   UI components
  lib/          id generation, hash routing and theme
  state/        reducer, localStorage persistence and the store hook
  i18n.ts       translations and language detection
  types.ts      data model
```

## Deploying to Vercel

1. In Vercel, choose **Add New → Project** and import this repository.
2. Keep the detected **Vite** preset (build `npm run build`, output `dist`) and
   deploy. No environment variables are needed.
3. Every push to `main` then deploys to production.

### Custom domain

1. In the Vercel project, open **Settings → Domains** and add
   `sl.alianzagyc.com`.
2. At the DNS provider of `alianzagyc.com`, create a `CNAME` record with the name
   `sl`, using the target value Vercel shows for the domain.
3. Wait for DNS propagation. Vercel issues the HTTPS certificate automatically.

## About the data

Lists live only in the browser where they were created: they are not shared
between devices, and clearing site data removes them. Storage is also separate
for each domain, so lists created on a `*.vercel.app` URL will not appear on
`sl.alianzagyc.com`.
