# SupportDesk — Customer Support Ticketing Portal

A professional, production-grade Customer Support Ticketing Portal built with React 18, featuring a premium SaaS-quality UI with dark mode, analytics, and full CRUD ticket management.

---

## Features

- **Dashboard** — Live stats, area chart, category pie chart, recent tickets
- **Ticket Management** — Grid/list views, search, multi-filter, export CSV
- **Create Ticket** — React Hook Form with real-time validation and character counters
- **Ticket Details** — Activity timeline, comment system, status workflow, agent metadata
- **Analytics** — Bar, line, pie, radar charts powered by Recharts
- **Dark Mode** — Full dark/light toggle persisted in state
- **Responsive** — Mobile, tablet, desktop layouts with collapsible sidebar
- **Animations** — Framer Motion page transitions, card hovers, skeleton loaders
- **Accessibility** — ARIA labels, keyboard navigation, semantic HTML

---

## Screenshots

> Add screenshots of Dashboard, Tickets, Create Ticket, Analytics pages here.

---

## Folder Structure

```
src/
├── components/
│   ├── common/        # Badges, Skeleton, States, ConfirmModal
│   ├── dashboard/     # StatCard
│   ├── layout/        # Layout, Sidebar, Header
│   └── tickets/       # TicketCard, FilterBar
├── context/           # TicketContext (useReducer state)
├── data/              # mockData.js
├── pages/             # Dashboard, TicketsPage, CreateTicket, TicketDetail, Analytics
└── utils/             # helpers.js (formatting, config maps, CSV export)
```

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| React Router DOM 6 | Client-side routing |
| React Hook Form | Form handling & validation |
| Framer Motion | Animations |
| Recharts | Charts & analytics |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| React Toastify | Notifications |
| date-fns | Date formatting |
| UUID | Unique IDs |

---

## Installation

```bash
git clone https://github.com/yourname/support-portal
cd support-portal
npm install
```

## Running

```bash
npm start
# Opens on http://localhost:3000
```

## Build for Production

```bash
npm run build
```

---

## Architecture

- **Context + useReducer** — All ticket state managed centrally, no prop drilling
- **Lazy Loading** — All pages loaded on demand for fast initial render
- **Memoization** — React.memo, useMemo, useCallback throughout for performance
- **Component Separation** — Atomic design: common → layout → feature components
- **Dark Mode** — CSS class strategy (`dark:` Tailwind variants) toggled at root
