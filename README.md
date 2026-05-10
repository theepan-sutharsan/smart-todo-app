# Smart Todo

A task app built with Next.js, with tasks persisted in the browser.

## Technologies Used

| Technology | Role |
|------------|------|
| **Next.js** | React framework with App Router, file-based routing, and server components |
| **TypeScript** | Static typing for JavaScript — catches bugs before runtime |
| **Tailwind CSS** | Utility-first CSS framework for fast, responsive styling |
| **localStorage** | Browser API for client-side data persistence (no backend required) |
| **React Hooks** | `useState`, `useEffect`, `useRouter` for state and side effects |
| **Node.js** | JavaScript runtime required to run the Next.js development server |

## Routing structure

| Route | Purpose |
|-------|---------|
| **`/`** | Dashboard: stats, progress bar, and feature highlights (`HomeDashboard`). |
| **`/tasks`** | Full task management: add, search, filter, toggle complete, delete, clear completed. |
| **`/login`** | Login — uses the `(auth)` layout (no global Header/Footer). |
| **`/signup`** | Sign up — same auth layout. |
| **`*` (unknown)** | Custom **404** via `not-found.tsx`. |

Login and signup live under **`src/app/(auth)/`**, a Next.js **route group**. Parentheses mean `(auth)` does **not** appear in the URL; it only groups routes so they can share `layout.tsx` (centered card, no site chrome). The root `AppShell` also skips Header/Footer on `/login` and `/signup` so auth stays minimal.

## Getting Started

Install dependencies (if needed), then run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — run ESLint
