# 🎟️ TicketHub Web

Front-end for **TicketHub**, a ticketing platform built as a portfolio project. It is the web client of the
[**events-api**](https://github.com/LarissaOlimpio/events-api) back-end (Spring Boot, `localhost:8080`), and it keeps
mock data only for the features the API does not provide yet.

> 🚧 **Under Development**  
> This project is currently under development and new features are continuously being added. It evolves together with
> the [events-api](https://github.com/LarissaOlimpio/events-api) repository.

> Current status: public storefront, authentication, and organizer area (events and coupons list). See the [roadmap](#roadmap).

## Related repositories

| Repository                                                 | Description                                                           |
| ---------------------------------------------------------- | --------------------------------------------------------------------- |
| [events-api](https://github.com/LarissaOlimpio/events-api) | Back-end REST API (Spring Boot, PostgreSQL, JWT) consumed by this app |
| TicketHub Web (this repository)                            | React front-end: storefront, authentication and organizer area        |

## Stack

- React 19 + TypeScript (strict) + Vite
- TanStack Router (file-based routing) and TanStack Query (server state)
- React Hook Form + Zod (forms and validation)
- Tailwind CSS 4 + lucide-react
- pnpm · ESLint · no tests configured yet

## Getting Started

1. Start the back-end from the [events-api](https://github.com/LarissaOlimpio/events-api) repository (it listens on
   `localhost:8080` and creates demo events and demo users on first run; see its README for the credentials).
2. Run the front-end:

```bash
pnpm install
pnpm dev
```

| Variable            | Purpose                                                                           |
| ------------------- | --------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | API base URL (defaults to `/api`; Vite proxies `/api` to `http://localhost:8080`) |
| `VITE_USE_MOCKS`    | `true` uses mocks for auth and public events; `false` uses the real API           |

The organizer area (`/org`) **always uses the real API**, so keep `VITE_USE_MOCKS=false` and the back-end running. Restart `pnpm dev` whenever you change `.env.local`.

## Structure

```
src/
├── api/                 # HTTP clients and mocks (auth, events, coupons, org-coupons)
├── components/
│   ├── layout/          # PublicLayout, AuthLayout, OrgLayout
│   └── ui/              # TextField, PasswordField
├── features/
│   ├── auth/            # login, sign up, forgot/reset password
│   ├── events/          # storefront, event details, ticket selector
│   └── org-events/      # organizer event list, coupon modal and form
├── hooks/
├── lib/                 # roles (guards), errors, helpers
├── mocks/
└── routes/              # _auth, _public, org (file-based routes)
```

## Routes

| Path                                                       | Page                                          | Access           |
| ---------------------------------------------------------- | --------------------------------------------- | ---------------- |
| `/`                                                        | Storefront (search, filters, cards)           | Public           |
| `/events/$slug`                                            | Event details, ticket batches, coupon         | Public           |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | Authentication                                | Guests only      |
| `/org`                                                     | Organizer layout (redirects to `/org/events`) | ORGANIZER, ADMIN |
| `/org/events`                                              | Organization events, with coupons in a modal  | ORGANIZER, ADMIN |

Route guards use `requireRole` (`src/lib/roles.ts`) inside `beforeLoad`. **True authorization is enforced on the back-end**; front-end guards only improve user experience.

## Authentication

- Roles: `CUSTOMER`, `ORGANIZER`, `ADMIN`. The user payload includes `organizationId` (null for customers and admins).
- JWT stored in `localStorage` (`tickethub.session`), sent as `Authorization: Bearer`. A `401` response clears the session.
- Pending decision: migrate to an `HttpOnly` cookie (to be documented in an ADR).

## Organizer Area

- **Events:** paginated table showing title, date, city, status (Draft/Published), and category.
- **Coupons per event (modal):** list, create, edit, and activate/deactivate. Rules: code between 3 and 100 characters, discount from 1% to 100%, future expiration date, optional usage limit.
- Organizers can only view and modify data belonging to their own organization (enforced by the back-end).

Endpoints used: `GET /api/event`, `GET|POST /api/coupon/event/{eventId}`, `PUT /api/coupon/{id}`, `PATCH /api/coupon/{id}/active`.

## Conventions

- URLs, route paths, and file names in **English**; UI copy in **Portuguese (pt-BR)**.
- Routes under `src/routes` are created manually; `routeTree.gen.ts` is auto-generated by the router plugin and must not be edited by hand.
- Forms: React Hook Form + Zod (`mode: "onTouched"`), inputs using `TextField`/`PasswordField`.
- Back-end errors follow `problem+json` and are handled in `src/lib/errors.ts`.

## AI-assisted development

Parts of this project were developed with the help of the [OpenAI Codex CLI](https://github.com/openai/codex). The
agent's context and working rules live in [`AGENTS.md`](AGENTS.md). Generated changes are reviewed as diffs before
being applied.

## Roadmap

Based on the project plan (back-end and front-end phases).

- [x] Public storefront, event details by slug, login, sign up, and password reset
- [x] Role-based route guards and organizer layout
- [x] Organizer event list and coupon management modal
- [ ] Create and edit events, including ticket batches and publish/unpublish actions
- [ ] Organization registration, invite acceptance, and admin approval (`/admin`)
- [ ] Customer area (`/conta`): checkout with coupon, timed reservation countdown, QR Code tickets
- [ ] Testing (Vitest, Playwright), Storybook, and deployment

## Known Caveats

- Token stored in `localStorage` (XSS risk).
- Coupon validation on the public event page is still mocked.
- Verify whether the public event details page already consumes real ticket batches from the API (previously synthesized).
- No automated tests or CI pipeline configured on the front-end yet.
