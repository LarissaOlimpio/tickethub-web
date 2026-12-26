# TicketHub Web

Front-end for TicketHub, a ticketing platform built as a portfolio project. It consumes the [events-api](https://github.com/LarissaOlimpio/events-api) Spring Boot back-end.

> Current status: public storefront, authentication, organizer onboarding, organizer area (events and coupons) and an admin panel to review organizations. See the [roadmap](#roadmap).

https://github.com/user-attachments/assets/3c7b4fe8-905e-4623-bca8-e8116be5adfc

## Admin panel under construction




https://github.com/user-attachments/assets/92b692d4-6bf9-4870-b00e-a7ca0d9c1bb2




## Related repositories

| Repository                                                 | Description                                                            |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| [events-api](https://github.com/LarissaOlimpio/events-api) | Spring Boot REST API with PostgreSQL and JWT                           |
| TicketHub Web                                              | React front-end for the storefront, authentication, and organizer area |

## Stack

- React 19, TypeScript (strict), and Vite
- TanStack Router and TanStack Query
- React Hook Form and Zod
- Tailwind CSS 4 and lucide-react
- pnpm and ESLint

## Getting Started

The back-end must be running before using the front-end. Start it from the [events-api repository](https://github.com/LarissaOlimpio/events-api) and follow its README for configuration and credentials. The API listens on `localhost:8080`.

Then run the front-end:

```bash
pnpm install
pnpm dev
```

| Variable            | Purpose                                                                           |
| ------------------- | --------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | API base URL (defaults to `/api`; Vite proxies `/api` to `http://localhost:8080`) |

Restart `pnpm dev` after changing `.env.local`.

## Structure

```
src/
├── api/                 # Back-end clients and Zod schemas
├── components/          # Shared layout and UI
├── features/
│   ├── auth/            # Login, sign up, and password reset
│   ├── events/          # Storefront and event details
│   └── org-events/      # Organizer event list and coupon management
├── hooks/
├── lib/
└── routes/              # File-based routes
```

## Routes

| Path                                                       | Page                                                                   | Access                |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------- |
| `/`                                                        | Storefront with search, filters, and event cards                       | Public                |
| `/events/$slug`                                            | Event details, ticket batches, and coupon validation                   | Public                |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | Authentication                                                         | Guests only           |
| `/org`                                                     | Organizer layout                                                       | ORGANIZER, ADMIN      |
| `/org/events`                                              | Organization events and coupon management                              | ORGANIZER, ADMIN      |
| `/for-organizers`                                          | Company registration form                                              | Public                |
| `/accept-invite`                                           | Accepts an invitation and creates the organizer password               | Public (with a token) |
| `/admin/organizations`                                     | Organizations list with status tabs, search and approve/reject actions | ADMIN                 |
| `/admin/organizations/$organizationId`                     | Organization detail: invitation, organizers, events and coupons        | ADMIN                 |

Route guards use `requireRole` in `beforeLoad`. Back-end authorization remains authoritative.

## Authentication

- Roles: `CUSTOMER`, `ORGANIZER`, and `ADMIN`.
- The session token is stored in `localStorage` and sent as `Authorization: Bearer`. A `401` response clears the session.
- Token storage can move to an httpOnly cookie when supported by the back-end.

## Organizer Area

- Events: paginated list with title, date, city, status, and category.
- Coupons per event: list, create, edit, and activate/deactivate.
- Coupon rules: code from 3 to 100 characters, discount from 1% to 100%, future expiration, and optional usage limit.
- Organizers can only access data belonging to their organization; the back-end enforces this.

Endpoints include `GET /api/event`, `GET|POST /api/coupon/event/{eventId}`, `PUT /api/coupon/{id}`, and `PATCH /api/coupon/{id}/active`.

## Conventions

- Code, route paths, and file names are in English; UI copy is Brazilian Portuguese.
- Routes under `src/routes` are maintained manually. `src/routeTree.gen.ts` is generated and must not be edited by hand.
- Forms use React Hook Form and Zod with `mode: "onTouched"`.
- API errors follow `problem+json` and are handled in `src/lib/errors.ts`.

## AI-assisted development

This project uses [OpenAI Codex CLI](https://github.com/openai/codex). See [AGENTS.md](AGENTS.md) for the agent's working rules.

## Organizer onboarding

1. A company fills the public form at `/for-organizers`; the organization is created as `PENDING`.
2. An admin approves or rejects it at `/admin/organizations`. Approval sends an invitation email to the contact.
3. The contact opens `/accept-invite?token=...`, chooses a password and lands logged in at `/org/events`.
4. Organizers manage events and coupons of their own organization only; admins can see every organization's events
   and coupons separately.

In development, read the invitation email in the local inbox (Mailpit, http://localhost:8025) or, with the default
configuration, in the back-end console. See the [events-api](https://github.com/LarissaOlimpio/events-api) README.

## API contract

The back-end is a separate repository. The contract used by this project is exported to `docs/api/openapi.json`;
regenerate it with the back-end running:

```powershell
Invoke-WebRequest -Uri http://localhost:8080/v3/api-docs -OutFile docs/api/openapi.json
```

### Roadmap (replace)

- [x] Public storefront, event details by slug, login, sign up and password reset
- [x] Role-based route guards, organizer layout, event list and coupon management
- [x] Real coupon validation on the event page
- [x] Organization registration, invitation acceptance and admin approval
- [x] Admin panel with events and coupons separated by organization
- [ ] Real ticket batches on the event page and create/edit events (with batches and publication)
- [ ] Customer area: checkout, timed reservation countdown, QR Code tickets
- [ ] Testing (Vitest, Playwright), Storybook and deployment

### Known Caveats (replace)

- Token stored in `localStorage` (XSS risk); migration to an `HttpOnly` cookie is planned.
- Ticket batches on the event page are still generated by the front-end (`temporaryBatches.ts`).
- Invitation emails are only readable locally (console or Mailpit).
- No automated tests or CI pipeline on the front-end yet.
