# TicketHub Web

Public-facing and back-office front-end for a ticket sales platform (a "mini-Sympla"). Everything is mocked for now; the data layer will later be swapped for a Spring Boot REST API.

## Stack

React + TypeScript (Vite, strict mode), TanStack Router (file-based routing), TanStack Query, Tailwind CSS v4, lucide-react. Package manager: pnpm. Path alias: `@` = `src`.

## Hard rules

- NEVER create, rename, move or delete files inside `src/routes`, and NEVER edit `src/routeTree.gen.ts`. The route structure is owned by me. Only edit the contents of route files that already exist, and never change the string passed to `createFileRoute`. If a route is missing, tell me instead of creating it.
- NEVER install dependencies unless I ask.
- NEVER use `any`. Prefer explicit types, generics or `unknown` with narrowing. Avoid unnecessary `as` casts.
- Keep answers short: no long explanations. At the end, list only the files you created or changed.
- Before finishing, run `pnpm build` and `pnpm lint` and fix every error.

## Language

- Code, file names, folder names, identifiers and routes: English.
- Text shown to the user in the UI and mock content (event titles, cities, descriptions): Brazilian Portuguese.
- Domain enums use English values (e.g. `music`, `PENDING`, `CUSTOMER`) and are mapped to Portuguese labels in the UI.

## Architecture

- Route files in `src/routes` are thin: only `validateSearch`, `beforeLoad` guards and rendering a single component from `src/features`. No components or hooks inside `src/routes`.
- Feature code lives in `src/features/<area>/{components,hooks}`. Shared UI primitives in `src/components/ui`, shared layout in `src/components/layout`, shared hooks in `src/hooks`, helpers in `src/lib`.
- Data access: components never import from `src/mocks`. They use TanStack Query hooks in `src/features/<area>/hooks`, which call async functions in `src/api`. Those functions return Promises with ~300 ms artificial delay and read from `src/mocks`. Swapping mocks for the real API later must only touch `src/api`.
- Types shared across the app live in `src/api/types.ts`. Money is an integer number of cents. Dates are ISO strings.
- Filters, search and sorting state live in the URL via typed search params (`validateSearch`, no extra library). Invalid values fall back to defaults.
- Auth is mocked (src/api/auth.ts + a localStorage session). It is for development only and must never be treated as real security; the real implementation will use httpOnly cookies issued by the back-end.
- Zod is the single way to validate untrusted data: form input, URL search params and anything read from localStorage. Define schemas next to the feature (e.g. src/features/auth/schemas.ts) and derive types with z.infer instead of writing them twice. Error messages inside schemas are in Brazilian Portuguese.
- All forms use React Hook Form with zodResolver (from @hookform/resolvers/zod), mode "onTouched". Do not install any other dependency.
- src/api exposes one facade per module (e.g. events.ts). A module may have an HTTP implementation (_.http.ts) and a mock one (_.mock.ts), selected by VITE_USE_MOCKS; modules without an HTTP implementation always use mocks. HTTP responses are parsed with Zod schemas (src/api/schemas.ts). Money from the API is integer cents. Categories and roles are uppercase enums (MUSIC, CUSTOMER...).

## Routes (owned by me)

- Public layout `_public`: `/` (event catalog, home page), `/events/$slug` (event details), `/login`, `/signup`, `/for-organizers`.
- `/account/*` (CUSTOMER, ORGANIZER, ADMIN), `/org/*` (ORGANIZER, ADMIN), `/admin/*` (ADMIN).
- Roles: CUSTOMER, ORGANIZER, ADMIN. Guards are only a UX concern; real authorization will be enforced by the back-end.
- Layout files sit next to their folder (`org.tsx` + `org/`), never as `route.tsx` inside the folder.

## UI

- Mobile-first, responsive, accessible (labels, visible focus, aria-live where content updates).
- Currency formatted with `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`; dates with `Intl.DateTimeFormat('pt-BR')`.
- Every list has loading (skeleton), empty and error (with retry) states.
- No external images; use gradients or CSS shapes as placeholders.
