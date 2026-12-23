<div align="center">

# 💬 React Workspace Chatbot UI

**Sleek Workspace AI Chat & Prompt Composer UI built with React 19, TypeScript, Vite, and Tailwind CSS v4.**

<p>
  <img src="https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="#-ui-showcase">Screenshots</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-keyboard-shortcuts">Shortcuts</a> •
  <a href="#-workspace-ui-collection">UI Collection</a>
</p>

<br />

<img src="./docs/screenshots/chatbot-home.png" alt="React Workspace Chatbot UI — Welcome & Prompt Composer" width="100%" />

</div>

---

## ✨ UI Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <strong>🧾 Live Thread &amp; Structured Output Cards</strong>
      <br /><br />
      <img src="./docs/screenshots/chatbot-thread.png" alt="Live Chat Thread with Structured Summary Card" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>🧠 Workspace Memory Manager</strong>
      <br /><br />
      <img src="./docs/screenshots/chatbot-memory.png" alt="Workspace Memory Modal" width="100%" />
    </td>
  </tr>
</table>

---

## 🚀 Key Features

| Area | What's Included |
| :--- | :--- |
| **Editorial Welcome & Composer** | `Newsreader` serif greeting paired with a softly glowing prompt card featuring `Tab` example auto-fill, `+` file attachments, `@` account mentions, `Tools` toggles, response mode selector (`Model Fusion`, `Fast Draft`, `Deep Analysis`), and voice toggle. |
| **Workspace Scopes & Quick Chips** | Scope queries across **All Workspace**, **Sales & CRM**, **Finance**, and **Documents**, with one-click quick action chips (`Message someone`, `Summarise contract`, `Email customer`, `Add note`). |
| **Rich Chat Thread & Follow-ups** | Multi-turn conversation stream with structured key-value summary cards (for invoices and contracts), clickable follow-up chips, copy, regenerate, thumbs-up/down feedback, and inline user message editing/resending. |
| **Persistent Chat History** | Automatically saves conversations to `localStorage`, supports pinning/deleting cards, refreshing/expanding the grid, and switching chats from the toolbar **History** menu. |
| **Suggested Apps & Markdown Export** | Filterable workspace app cards (`Stripe Billing`, `HubSpot CRM`, `Slack`, `Google Calendar`, `Notion Docs`, `Gmail`) and **Export chat (`.md`)**. |
| **Memory & Settings Modals** | Create, toggle, and delete persistent workspace memory rules (**Memory**) and customize default answer style (**Settings**). |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Tab` | Auto-fill the example prompt when the composer is empty |
| `Enter` | Send message (`Shift + Enter` for a new line) |
| `⌘ K` / `Ctrl + K` | Focus sidebar navigation search |
| `Esc` | Close active modal or popover |

---

## 🛠️ Quick Start

> **Prerequisites:** Node.js `20.19+` (or `22.12+`) and npm `10+`.

```bash
# Clone the repository
git clone https://github.com/Niralyx/react-workspace-chatbot-ui.git
cd react-workspace-chatbot-ui

# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev
```

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3000` (opens `/chat`) |
| `npm run build` | Type-check (`tsc -b`) and create production bundle |
| `npm run lint` | Run `oxlint` static analysis |
| `npm run preview` | Preview production build on port `3000` |

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── common/          # Avatar, Badge, Button, EmptyState, Input, Modal, SearchInput, SparkMarkIcon
│   └── layout/          # AppLayout, Sidebar, MobileNavigation, Navbar, QuickChatModal
├── contexts/            # UI state context (sidebar, quick chat, memory modal)
├── data/                # Seed previous chats, suggested apps, memories & navigation JSON
├── hooks/               # useSidebar, useMobileMenu, useUIContext
├── pages/
│   ├── ChatBot/         # PromptComposer, ChatThreadView, ChatModals, ChatBotPage
│   └── Placeholder/     # Lightweight placeholder view for non-chat sidebar routes
├── routes/              # AppRoutes (/ -> /chat) & route metadata
└── styles/              # Tailwind CSS v4 @theme tokens & utility rules
```

---

## 🎨 Workspace UI Collection

Explore the other standalone SaaS UIs built with the same clean design system:

| Project | Description | Repository |
| :--- | :--- | :--- |
| **App Library UI** | Integrations marketplace with card/table views, OAuth wizard & Manage View drawer | [Niralyx/react-app-library-ui](https://github.com/Niralyx/react-app-library-ui) |
| **Meetings & Calendar UI** | Day/Week/Month calendar, mini calendar, 4-step scheduling wizard & detail drawer | [Niralyx/react-meetings-calendar-ui](https://github.com/Niralyx/react-meetings-calendar-ui) |

---

<div align="center">

MIT © 2026 [Niralyx](https://github.com/Niralyx) — Built with React 19, TypeScript & Tailwind CSS v4

</div>
