# 1. Project Overview

**BookLibrary** is a front-end application that presents a gallery of world books. The user searches, browses categories, opens any book's page, and saves favourites. The site is bilingual (Arabic/English) and supports a dark theme.

## The idea in one line

> One interface that gathers thousands of books from Open Library and shows them in Arabic and English, simply and quickly.

## What does the user do?

- Opens the home page and sees a hero title, a search field, featured books, then the categories.
- Searches by title or author name, or picks a category such as "Science" or "History".
- Opens a book page and sees the cover, author, publication year, description and related subjects.
- Adds a book to favourites, where it stays saved in their browser.
- Switches the language, so the direction becomes right-to-left, and toggles the dark and light themes.

## What does the project NOT do?

The project is **front-end only**:

- There is no back end and no database.
- There is no login or user account.
- There is no buying or payment.
- The "Contact us" form sends nothing; validation happens in the browser only.

This is a deliberate choice: the university project aims to master React, not to build a full system.

## Technologies

- **React 19** to build the interface from components.
- **Vite 8** to run the project locally and build the final version.
- **React Router 7** to navigate between pages without a reload.
- **CSS Modules** to style each component in isolation.
- **Open Library API** as a real, free data source.
- **localStorage** to persist the language, theme and favourites.

## Folder structure

```
src/
  components/   reusable components
  context/      shared state (language, theme, favourites)
  data/         the static categories list
  docs/         this documentation (read and rendered inside /docs)
  hooks/        useDebounce, useFetch
  locales/      translation files ar.js and en.js
  pages/        one page per route
  services/     the only place that talks to the network
  styles/       design tokens and global styles
  utils/        small helper functions
```

## Where should I start reading?

1. `src/main.jsx` — entry point and provider mounting.
2. `src/App.jsx` — the route table.
3. `src/components/layout/Layout.jsx` — the overall shell.
4. `src/pages/Home.jsx` — the first page the user sees.
5. `src/services/openLibrary.js` — how we fetch data.