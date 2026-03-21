# RealState

A modern, customer-facing real estate platform built with **Next.js 15**, **TypeScript**, **Tailwind CSS** and **shadcn/ui**. The platform serves end customers (buyers, renters and property owners) through a premium dark landing page, and keeps an internal admin area separate under `/dashboard`.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui + Radix UI |
| Icons | Lucide React |
| Mock data | `src/lib/mock-data.ts` |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (public, no sidebar)
│   ├── page.tsx            # Public landing page  "/"
│   ├── globals.css
│   ├── dashboard/
│   │   ├── layout.tsx      # Dashboard layout (sidebar injected here)
│   │   └── page.tsx        # Admin dashboard  "/dashboard"
│   ├── customers/
│   │   └── page.tsx        # Admin customers list  "/customers"
│   └── orders/
│       ├── page.tsx        # Admin orders list  "/orders"
│       └── new/page.tsx    # New order form  "/orders/new"
├── components/
│   ├── public-nav.tsx      # Public navigation bar
│   ├── sidebar.tsx         # Internal admin sidebar
│   └── ui/                 # shadcn/ui primitives
└── lib/
    ├── mock-data.ts        # Mock data (properties, testimonials, stats, orders)
    └── utils.ts
```

---

## Routes

### Public (customer-facing)

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, search, featured properties, testimonials and CTA |
| `/properties` | Full property listing page *(planned)* |
| `/buy` | Properties for sale *(planned)* |
| `/rent` | Properties for rent *(planned)* |
| `/contact` | Contact / enquiry form *(planned)* |

### Internal (admin)

| Route | Description |
|-------|-------------|
| `/dashboard` | Admin overview with KPI cards, recent orders and customers |
| `/customers` | Customer management |
| `/orders` | Order management |
| `/orders/new` | Create a new order |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install and run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the public landing page.  
Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the internal admin area.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Design Decisions

- **Public / Admin split** — The root layout (`/`) has no sidebar. The `/dashboard` route group has its own layout that injects the admin sidebar. This keeps the customer experience clean and separate from internal tooling.
- **Dark theme** — A premium dark visual identity (`zinc-950` base) is used throughout, consistent between public and admin areas.
- **Mock data** — All data lives in `src/lib/mock-data.ts`. No backend or database is connected yet. When a backend is added, swap the imports for API calls.
- **shadcn/ui** — Component primitives are copied into `src/components/ui/`. Add new components with the shadcn CLI: `npx shadcn@latest add <component>`.

