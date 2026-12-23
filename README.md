# React Workspace Chatbot UI

A sleek, production-ready **Workspace AI Chat & Prompt Composer UI** built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Crafted for SaaS products that want a calm, editorial chat experience with rich structured output cards, workspace context tools, and persistent conversation history.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Features

- **Editorial Welcome & Prompt Composer:** Centered greeting with `Newsreader` serif typography, subtle gradient-glow prompt card, `Tab` example auto-fill, `+` file attachments, `@` account mentions, `Tools` toggles, response mode selector (`Model Fusion`, `Fast Draft`, `Deep Analysis`), and voice toggle.
- **Workspace Scopes & Quick Actions:** Filter context across `All Workspace`, `Sales & CRM`, `Finance`, and `Documents`, plus one-click action chips (`Message someone`, `Summarise contract`, `Email customer`, `Add note`).
- **Live Chat Thread & Structured Output Cards:** Clean multi-turn message stream with structured summary cards (for invoices and contracts), clickable follow-up chips, copy, regenerate, thumbs-up/down feedback, and inline user message editing/resending.
- **Persistent Previous Chats & Switcher:** Automatically saves conversations to `localStorage`, supports pinning/deleting cards, refreshing/expanding the history grid, and switching conversations from the toolbar `History` dropdown.
- **Suggested Applications & Export:** Searchable workspace connector cards (`Stripe Billing`, `HubSpot CRM`, `Slack`, `Google Calendar`, `Notion Docs`, `Gmail`) and **Export chat (`.md`)** support.
- **Memory & Settings Modals:** Manage persistent workspace memory rules (`Memory` in navbar) and configure default response mode and tone (`Settings`).

## Tech Stack

- **Framework:** React 19 + React Router DOM 7
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Tooling:** Vite 8 + Oxlint

## Getting Started

> Requires **Node.js 20.19+** (or 22.12+).

```bash
git clone https://github.com/Niralyx/react-workspace-chatbot-ui.git
cd react-workspace-chatbot-ui
npm install
npm run dev
```

The development server runs at **`http://localhost:3000`** and opens directly on `/chat`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run `oxlint` checks |
| `npm run preview` | Preview the production build on port `3000` |

## Project Structure

```text
src/
├── components/
│   ├── common/          # Reusable Avatar, Badge, Button, EmptyState, Input, Modal, SearchInput, SparkMarkIcon
│   └── layout/          # AppLayout, Sidebar, MobileNavigation, Navbar, QuickChatModal
├── contexts/            # UI state provider (sidebar, quick chat, memory modal)
├── data/                # Seed previous chats, suggested apps, memories, and navigation JSON
├── hooks/               # useSidebar, useMobileMenu, useUIContext
├── pages/
│   ├── ChatBot/         # PromptComposer, ChatThreadView, ChatModals, ChatBotPage
│   └── Placeholder/     # Lightweight placeholder view for non-chat sidebar routes
├── routes/              # AppRoutes (/ -> /chat) and route metadata
└── styles/              # Tailwind v4 @theme design tokens and base rules
```

## Related UI Projects

Part of the **Locally inc. Workspace UI Collection**:
- [react-app-library-ui](https://github.com/Niralyx/react-app-library-ui) — App Library & Integrations Marketplace UI
- [react-meetings-calendar-ui](https://github.com/Niralyx/react-meetings-calendar-ui) — Meetings & Calendar Scheduling UI

## License

MIT © 2026 [Niralyx](https://github.com/Niralyx)
