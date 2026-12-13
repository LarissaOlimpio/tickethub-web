# TicketHub Web

Front-end for TicketHub, a ticketing platform built as a portfolio project. It consumes the [events-api](https://github.com/LarissaOlimpio/events-api) Spring Boot back-end.

> **Under development:** public storefront, authentication, and organizer event and coupon management are available. See the roadmap below.


https://github.com/user-attachments/assets/3c7b4fe8-905e-4623-bca8-e8116be5adfc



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

| Path                                                       | Page                                                 | Access           |
| ---------------------------------------------------------- | ---------------------------------------------------- | ---------------- |
| `/`                                                        | Storefront with search, filters, and event cards     | Public           |
| `/events/$slug`                                            | Event details, ticket batches, and coupon validation | Public           |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | Authentication                                       | Guests only      |
| `/org`                                                     | Organizer layout                                     | ORGANIZER, ADMIN |
| `/org/events`                                              | Organization events and coupon management            | ORGANIZER, ADMIN |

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

## Roadmap

- [x] Public storefront, event details, login, sign up, and password reset
- [x] Role-based route guards and organizer layout
- [x] Organizer event list and coupon management
- [ ] Create and edit events, ticket batches, and publishing actions
- [ ] Organization registration, invite acceptance, and admin approval
- [ ] Customer checkout, reservation countdown, and QR Code tickets
- [ ] Automated tests, Storybook, and deployment

## Known Caveats

- Token remains in `localStorage` until an httpOnly cookie flow is available.
- Ticket batches are temporary until the back-end provides a batches endpoint.
- No automated tests or CI pipeline are configured on the front-end yet.
