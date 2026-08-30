# 08-zustand

**NoteHub** — a Next.js App Router application for browsing, searching, and managing
personal notes, backed by the public NoteHub API.

## Stack

- Next.js (App Router)
- React
- TypeScript
- TanStack Query
- Zustand
- Axios
- CSS Modules

Zustand stores the note-creation form draft (title, content, tag) with
`persist` middleware, so an in-progress note survives a page reload until it
is submitted or explicitly cleared.

## Features

- Browsing notes
- Search
- Pagination
- Creating and deleting notes
- Filtering notes by tag
- SSR prefetch with client-side hydration
- Not Found page
- Modal preview of a note via an intercepting route

## Routes

- `/`
- `/notes/filter/all`
- `/notes/filter/[tag]`
- `/notes/[id]`

## Getting started

```bash
npm install
npm run dev
```

## Environment variables

Create a `.env.local` file in the project root with:

```text
NEXT_PUBLIC_NOTEHUB_TOKEN=
```

## Scripts

```bash
npm run dev           # start the dev server
npm run build         # production build
npm run start         # run the production build
npm run lint          # ESLint
npm run format        # Prettier — write
npm run format:check  # Prettier — check only
```
