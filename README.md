# React Return Exercises

Weekly React and TypeScript exercises from my 16-week return to frontend development (November 2026 – March 2027). Exercises are built without a tutorial, except Week 4, which follows the official Next.js course. The larger portfolio projects live in their own repositories.

## Exercises

| Week | Exercise | What it practises | Status |
| --- | --- | --- | --- |
| 1 | [Product list](./week-01-product-list) | Components, props, state, filtering and searching a list | Done |
| 2 | [Bank holidays](./week-02-bank-holidays) | Effects, fetching, loading and error states, forms, typing API data | Done |
| 3 | [Routing and tests](./week-03-routing-and-tests) | Custom hooks, React Router, lifting state, Vitest, React Testing Library, CI | Done |
| 4 | [Next.js Learn](./week-04-nextjs-learn) | Official Next.js App Router course: layouts, pages, navigation, server components, data fetching, streaming | In progress |

Status values: In progress · Done · Needs rework

## Running an exercise

Weeks 1–3 are Vite + React + TypeScript apps (use `npm`). Week 4 is a Next.js app (use `pnpm`; see its README).

```bash
cd week-01-product-list
npm install
npm run dev
```

## How I work in this repository

- One folder per exercise, named `week-NN-short-name`.
- One branch per exercise, merged into `main` through a pull request.
- `main` always runs.
- AI tools are used for review and explanation only; the code is written by me first.

## Stack

React · TypeScript · Vite · Vitest · React Testing Library
