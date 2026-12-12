# Week 4: Next.js Learn (App Router course)

This folder holds my work through the official [Next.js Learn App Router course](https://nextjs.org/learn/dashboard-app) by Vercel. I am following the course, not building my own design: the starter code, the dashboard design and the steps come from the course. I read each chapter and type the code myself rather than copy-pasting it. Part of my 16-week return to frontend development; see the [exercise index](../README.md).

Started from the course's [starter example](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) with `create-next-app`.

## Run it

Needs Node.js 20.9 or later and pnpm.

```bash
pnpm i
pnpm dev
```

Then open http://localhost:3000. From chapter 6 the app needs a Postgres database: copy `.env.example` to `.env` and add the connection details. `.env` is ignored by Git.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · Postgres

## Progress

Week 4 covers the first half of the course. The second half follows in Week 5.

| Chapter | Topic | Status |
| --- | --- | --- |
| 1 | [Getting Started](https://nextjs.org/learn/dashboard-app/getting-started) | Done |
| 2 | [CSS Styling](https://nextjs.org/learn/dashboard-app/css-styling) | Not started |
| 3 | [Optimizing Fonts and Images](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images) | Not started |
| 4 | [Creating Layouts and Pages](https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages) | Not started |
| 5 | [Navigating Between Pages](https://nextjs.org/learn/dashboard-app/navigating-between-pages) | Not started |
| 6 | [Setting Up Your Database](https://nextjs.org/learn/dashboard-app/setting-up-your-database) | Not started |
| 7 | [Fetching Data](https://nextjs.org/learn/dashboard-app/fetching-data) | Not started |
| 8 | [Static and Dynamic Rendering](https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering) | Not started |
| 9 | [Streaming](https://nextjs.org/learn/dashboard-app/streaming) | Not started |

## What I learned

**Chapter 1:** I learned that `/app` contains all the components, routes and application logic. `/app/lib` contains the functions in the application such as reusable utility, and data fetching. `/app/ui` contains all the UI components for the application such as cards, forms, tables even buttons. `/public` contains the application assets, such as images, served from the sites root. `placeholder-data.ts` are placeholder-data where database or API is not yet available. `difinitions.ts` is a written TypeScript type for the shape of the data that will return from the database.

## AI use

The course code comes from Next.js Learn and is typed by me. Claude was used for explanations and to review my understanding of each chapter.
