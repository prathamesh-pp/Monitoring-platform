# CNAPP Dashboard

A small, responsive frontend implementation of the dashboard assignment. It uses the supplied categories and sample widgets as local JSON data; there is no backend or account setup.

## Features

- Dashboard widgets grouped into **CSPM Executive Dashboard**, **CWPP Dashboard**, and **Registry Scan**.
- Add a widget with a name, text, and category.
- Remove a widget with its cross button or uncheck it in **Manage widgets**.
- Search widget names, descriptions, and categories.
- Save dashboard changes in browser `localStorage`.
- Responsive layout with sample security charts and empty chart states.

## Stack

- React + TypeScript + Vite
- Redux Toolkit for dashboard state
- TanStack Query for the local dashboard template
- HeroUI for primary buttons and inputs
- shadcn-style Button primitive (Radix Slot, CVA, Tailwind Merge)
- Tailwind CSS and Lucide icons

## Run locally

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To make a production build:

```bash
npm run build
npm run preview
```

To reset the dashboard to its starter data, clear the `cnapp-dashboard-v1` item from this site’s local storage.
