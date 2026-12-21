# TicketHub Web

Public-facing and back-office front-end for a ticket sales platform (a "mini-Sympla"). The application uses the real Spring Boot REST API.

## Stack

React + TypeScript (Vite, strict mode), TanStack Router (file-based routing), TanStack Query, Tailwind CSS v4, lucide-react. Package manager: pnpm. Path alias: `@` = `src`.

## Hard rules

- NEVER create, rename, move or delete files inside `src/routes`, and NEVER edit `src/routeTree.gen.ts`. The route structure is owned by me. Only edit the contents of route files that already exist, and never change the string passed to `createFileRoute`. If a route is missing, tell me instead of creating it.
- NEVER install dependencies unless I ask.
- NEVER use `any`. Prefer explicit types, generics or `unknown` with narrowing. Avoid unnecessary `as` casts.
- Keep answers short: no long explanations. At the end, list only the files you created or changed.
- Before finishing, run `pnpm build` and `pnpm lint` and fix every error.
- The back-end (events-api) is a separate repository and is NOT accessible from this project. The source of truth for its contract is docs/api/openapi.json (an OpenAPI export; regenerate it from http://localhost:8080/v3/api-docs when the back-end changes) plus the error code list given in the task prompt. Do not open the whole file: extract only the paths and schemas you need with a short node script. Never guess an endpoint or field that is not in the contract: say it is missing.

## Language

- Code, file names, folder names, identifiers and routes: English.
- Text shown to the user in the UI and content: Brazilian Portuguese.
- Domain enums use English values (e.g. `music`, `PENDING`, `CUSTOMER`) and are mapped to Portuguese labels in the UI.

## Architecture

- Route files in `src/routes` are thin: only `validateSearch`, `beforeLoad` guards and rendering a single component from `src/features`. No components or hooks inside `src/routes`.
- Feature code lives in `src/features/<area>/{components,hooks}`. Shared UI primitives in `src/components/ui`, shared layout in `src/components/layout`, shared hooks in `src/hooks`, helpers in `src/lib`.
- src/api modules call the real back-end through src/api/http.ts; the project has no mock mode. Responses are parsed with Zod schemas. Test doubles, if ever needed, belong to test files only (for example MSW in the test setup).
- Data access: components use TanStack Query hooks in `src/features/<area>/hooks`, which call async functions in `src/api`.
- Types shared across the app live in `src/api/types.ts`. Money is an integer number of cents. Dates are ISO strings.
- Filters, search and sorting state live in the URL via typed search params (`validateSearch`, no extra library). Invalid values fall back to defaults.
- Auth uses the real API (src/api/auth.ts + a localStorage session). Front-end guards are for user experience only; authorization is enforced by the back-end.
- Zod is the single way to validate untrusted data: form input, URL search params and anything read from localStorage. Define schemas next to the feature (e.g. src/features/auth/schemas.ts) and derive types with z.infer instead of writing them twice. Error messages inside schemas are in Brazilian Portuguese.
- All forms use React Hook Form with zodResolver (from @hookform/resolvers/zod), mode "onTouched". Do not install any other dependency.
- API responses are parsed with Zod schemas (src/api/schemas.ts). Money from the API is integer cents. Categories and roles are uppercase enums (MUSIC, CUSTOMER...).
- Auth token handling is isolated in src/features/auth/lib/sessionStore.ts and src/api/http.ts. The token is kept in localStorage until it can be replaced by an httpOnly cookie issued by the back-end. Never read or write the token anywhere else and never log it.
- API errors are RFC 7807 problem+json with a stable "code" field. User-facing messages are derived from the code, in Brazilian Portuguese; never show the back-end "detail" or "errors" text to users.

## UI

- Mobile-first, responsive, accessible (labels, visible focus, aria-live where content updates).
- Currency formatted with `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`; dates with `Intl.DateTimeFormat('pt-BR')`.
- Every list has loading (skeleton), empty and error (with retry) states.
- No external images; use gradients or CSS shapes as placeholders.

## Routes (owned by me) and roles

- Public layout `_public`: `/` (event catalog, home page), `/events/$slug` (event details), `/login`, `/signup`, `/for-organizers`.
- `/account/*` (CUSTOMER, ORGANIZER, ADMIN), `/org/*` (ORGANIZER, ADMIN), `/admin/*` (ADMIN).
- Layout files sit next to their folder (`org.tsx` + `org/`), never as `route.tsx` inside the folder.
- Public: /, /events/$slug, /for-organizers. Auth screens (_auth): /login, /signup, /forgot-password, /reset-password, /accept-invite. Organizer: /org/*. Admin: /admin/organizations and /admin/organizations/$organizationId.
- getHomeForRole (src/lib/roles.ts) decides the landing page after login (CUSTOMER "/", ORGANIZER "/org/events", ADMIN "/admin/organizations"). Guards use requireRole; real authorization lives in the back-end.

## API and data

- The project has no mock mode: every module in src/api calls the real back-end. The only fabricated data is the temporary ticket batch in src/features/events/lib/temporaryBatches.ts (until the batches endpoint is integrated).
- Zod schemas follow docs/api/openapi.json: fields marked nullable there are nullable here and the rest is strict. At the API boundary, map the back-end pages (Spring Page "content/number" or PageResponse "items/page") to the internal { items, page, size, totalElements, totalPages, last }.
- Error handling: getErrorMessage (src/lib/errors.ts) maps the back-end "code" to Portuguese messages; never show the back-end "detail" or "errors" text. A failed response parse is an ApiError INVALID_RESPONSE, and in development the Zod issues are logged to the console (never tokens).

## UI conventions

- Mutation feedback: reset the mutation state when a form opens or a modal closes; success banners disappear by themselves and never coexist with error banners; 409 duplicates become field errors.
- The coupons modal is shared (src/features/coupons) by the organizer area and the admin organization detail page.
- Money is integer cents; format with Intl pt-BR BRL.
