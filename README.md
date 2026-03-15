# Frontend Setup – Next.js Page Router

A modern frontend starter template built with **Next.js Page Router**, **React**, **Tailwind CSS**, and **HeroUI**.

This project provides a clean and scalable starting point for building frontend applications with a well-organized architecture and modern developer tooling.

---

# Tech Stack

Core technologies used in this project:

- Next.js (Page Router)
- React
- TypeScript
- Tailwind CSS
- HeroUI
- Framer Motion

Developer tooling:

- ESLint
- Prettier
- Husky
- lint-staged

---

# Project Structure

```
src
 ├ components
 ├ config
 ├ constants
 ├ contexts
 ├ hooks
 ├ libs
 ├ pages
 │  ├ api
 │  ├ _app.tsx
 │  ├ _document.tsx
 │  └ index.tsx
 ├ services
 ├ styles
 ├ types
 └ utils
```

### components

Reusable UI components.

### config

Application configuration such as environment setup.

### constants

Static constants used across the application.

### contexts

React context providers used for global state management.

### hooks

Custom React hooks.

### libs

Reusable library utilities and external integrations.

### pages

Next.js Page Router structure.

- `_app.tsx` – global application wrapper
- `_document.tsx` – custom HTML document
- `index.tsx` – main entry page
- `api/` – API routes

### services

Application service layer (API logic, business logic).

### styles

Global styles and Tailwind configuration.

### types

Shared TypeScript type definitions.

### utils

General helper functions.

---

# Installation

Clone the repository:

```
git clone <repository-url>
```

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Open:

```
http://localhost:3000
```

---

# Available Scripts

Start development server:

```
npm run dev
```

Build production bundle:

```
npm run build
```

Run production server:

```
npm run start
```

Format code:

```
npm run format
```

Run lint check:

```
npm run lint
```

Fix lint errors:

```
npm run lint:fix
```

---

# Code Quality

This project uses:

- ESLint for static code analysis
- Prettier for consistent formatting
- Husky and lint-staged for pre-commit hooks

Before each commit:

- staged files are linted
- code is automatically formatted
- commits are blocked if errors exist

---

# Styling

Tailwind CSS is used as the primary styling solution.

Global styles are defined in:

```
src/styles/globals.css
```

---

# API Routes

API routes can be defined inside:

```
src/pages/api
```

Example:

```
src/pages/api/hello.ts
```

---

# License

MIT
