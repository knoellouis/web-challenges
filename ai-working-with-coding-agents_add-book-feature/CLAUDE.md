# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Bookshelf: a small React app that lists books. You can search by title, filter by genre, mark books as read, and remove them. There is no backend. State lives in `App`.

## Stack

React 19, TypeScript (strict), Vite 5, Vitest 2 with jsdom and Testing Library. Requires Node.js 22.22 or newer. There is no linter.

## Commands

- `npm run test:run`: runs all tests once. **Always use this one.** `npm test` starts watch mode and never exits, so do not run it.
- `npx vitest run src/books.test.ts`: runs a single test file. Add `-t "name"` to run only tests whose name matches.
- `npm run check`: type check (`tsc --noEmit`).
- `npm run dev`: dev server on port 3000.
- `npm run build`: production build.

## Architecture

- `src/types.ts`: `Book`, `Genre` (`fantasy | sci-fi | mystery | non-fiction`), `GenreFilter` (a `Genre` or `"all"`). `rating` is 0 to 5, and `0` means "not rated".
- `src/books.ts`: pure logic with no UI (filtering, toggling, removing, stats). `App` calls these functions and passes the result to `setBooks`.
- `src/App.tsx`: holds all state (`books`, `genre`, `query`) and passes data and callbacks down to the components. The components have no state of their own.
- `src/data.ts`: the sample books (`initialBooks`). The tests depend on its exact contents, for example 5 books, 2 of them sci-fi, and the titles.
- `src/App.test.tsx`: integration tests that render the whole `App`.

## Conventions

- Components live in `src/components/<Name>/index.tsx`, use a default export, and have a props type called `<Name>Props` (not exported). The test goes in `src/components/<Name>/<Name>.test.tsx`, next to the component.
- Logic that is not UI goes in `src/books.ts`, and its tests go in `src/books.test.ts`.
- Never change state in place. Functions take an array and return a new one (`map`, `filter`, spread).
- Vitest globals are **off**. Import `describe`, `test`, and `expect` from `"vitest"` in every test file. jest-dom matchers and the `cleanup` call are set up in `src/setupTests.ts`.
- In tests, query by role or label (`getByRole`, `getByLabelText`) and simulate user actions with `userEvent.setup()`. When a test calls a `books.ts` function, pass it `structuredClone(initialBooks)` so the shared data never changes.

## Off limits

- Do not add dependencies without asking first.
- Do not edit `src/data.ts`.
- Never change a test to make it pass unless the requirement changed. Fix the code instead.
