# Week 3: UK bank holidays with routing and tests

The Week 2 bank holidays app, changed after a (fictional) client request: a short home page per region, a full list grouped by year, links that open a region directly, and automated tests with a CI check. Built with React and TypeScript. Part of my 16-week return to frontend development; see the [exercise index](../README.md).

**Live:** [UK bank holidays with routing](https://ellis-uk-bank-holidays-routes.vercel.app)

## Run it

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run test`, `npm run test:watch`.

## Stack

React 19 · TypeScript · Vite · React Router · Vitest · React Testing Library · GitHub Actions · Vercel

## Routes

- `/` → `/england-and-wales`
- `/:region`: next holiday, the next three, date check
- `/:region/all`: all upcoming holidays, grouped by year
- anything else: not found

## Tests

- Unit: date state, relative days, grouping by year
- Component: date-check validation, full list by year, region select
- CI: lint, test and build run on every pull request that changes this folder

## What it practises

Custom hooks, lifting state, nested and layout routes, URL parameters as state, type predicates, unit and component testing, continuous integration, SPA deep links on Vercel.

## Decisions

- **What the hook owns:** The `useBankHolidays` hook fetches the GOV.UK data, holds the `loading`, `error` and `success` state, cancels the in-flight request with an `AbortController` on cleanup, and returns a `tryAgain` function. The cleanup runs both when App unmounts and when a retry re-runs the effect.
  
- **Where the data lives and how pages get it:** Data lives at the top level in `App` above the route components. Moving between region home page and full list, does not make a second network request. `RegionLayout` handles the loading and error states, and passes a validated `region` and fetched data down to child pages via React Router's `Outlet` which pages read via `useOutletContext`. I chose to use "Outlet Context" rather than "React Context" because React Router already provides the context, there's no provider boilerplate, and the data is only visible to the layout's child routes. React context is for state that distant, unrelated components need.
  
- **Why the region is in the URL:** Putting the region in the URL `(/:region)` makes the URL the single source of truth instead of duplicating it in `useState`. Users can bookmark or share a direct link to /scotland or /northern-ireland, reload the page without losing their selected region, and use the browser's Back and Forward buttons naturally.
  
- **How invalid regions are handled:** Route parameters from `useParams()` are typed as `string | undefined`, so `RegionLayout` validates `:region` using an `isDivision` type predicate against the known `divisionLabels` keys. If the segment isn't a valid division, such as `/wales`, RegionLayout renders `NotFoundPage` with links back to the three valid regions. Any deeper unknown path such as `/scotland/foo` is caught by the `*` fallback route and also renders NotFoundPage.

- **The Node version that Object.groupBy needs:** `Object.groupBy` was added in ES2024 and requires Node.js 21 or later at runtime, as well as "ES2024" in TypeScript's `compilerOptions.lib` so type-checking recognizes it. I raised `lib` and `target` to ES2024, and CI pins Node 22 for this reason.

- **What I unit tested and what I component tested:**
  - Unit tests (Vitest): I tested the pure utility functions in isolation with hand-written inputs— `getDateState` (idle, empty submission, matching holiday, non-holiday with next holiday, and out-of-range years before/after the dataset), `formatRelativeDays` (today, tomorrow, and in N days relative to an explicit todayISO), and `groupHolidaysByYear` (year counts, chronological sorting of years and dates, and empty input).
  - Component tests (React Testing Library + userEvent): I tested what a user actually sees and interacts with in the DOM, querying by accessible roles and labels— `CheckHolidayDate` (submitting with no date displays "Enter a date" and marks the input invalid), `RegionAllPage` (renders one heading per year with the right holidays grouped under each, using Vitest fake timers to freeze the system clock so past/upcoming filtering never breaks as real calendar dates pass), and `Region` (selecting Scotland calls the change handler once with "scotland").

- **SPA deep links on Vercel (vercel.json):** Without the rewrite rule in `vercel.json`, opening or reloading a deep link like `/scotland/all` directly asks Vercel for a static file that doesn't exist and returns a 404; rewriting all routes to `index.html` lets React Router boot and handle the URL on the client.

## What I'd do next	
- Add a routing test for the not-found page: Render App inside MemoryRouter with an invalid region like `/wales` and an unknown nested path like `/scotland/foo` to verify that both show NotFoundPage with links to the three valid regions.
- Cache the GOV.UK response between visits: Store the fetched bank holidays JSON in localStorage with a timestamp so repeat visits render immediately without waiting on the network, while refreshing in the background when the data is stale.
- Link directly to the date check from the full list: Add a link on `/:region/all` for example, `/england-and-wales#check-date` that takes the user straight back to the date-check card on the region's home page rather than scrolling from the top.
- Remember the user's last selected region: Save the chosen division in localStorage so opening `/` redirects to their preferred region instead of always defaulting to England and Wales.

## AI use

Code written by me. Claude was used for code review, explanations and the HTML/CSS design that the pages are built from.
