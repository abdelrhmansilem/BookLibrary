# 2. Architecture and Structure

## Layers

The code is split into four clear layers, and each layer knows only the layer below it:

```
Pages (pages)            ← fetch data and decide what to show
      ↓
Components (components)  ← render props only, they do not know where data came from
      ↓
Shared state (context)   ← language, theme, favourites
      ↓
Services (services)      ← the network, returning structured data
```

## The golden rule

> **The page fetches, and the component renders.**

A component such as `BookCard` knows nothing about Open Library. It receives a book object:

```jsx
<BookCard book={book} />
```

This makes the component testable and reusable, and easier to explain.

## Component tree at runtime

```
main.jsx
  BrowserRouter
    I18nProvider
      ThemeProvider
        FavouritesProvider
          App
            Layout
              Navbar
              main > Outlet > the current page
              Footer
```

Each provider is responsible for one value. This separation means changing the theme does not re-render the book list, and changing the language does not touch favourites.

## Why this structure?

- Small files that are easy to read during the discussion.
- One responsibility per file: it is easy to point to the line responsible for a given behaviour.
- Dependencies flow one way: `services` imports no component, and `components` imports no service.

## Lifecycle of a data request (the book page example)

1. The user opens `/books/OL45804W`.
2. `BookDetails` reads `id` from `useParams`.
3. `useFetch` runs `getBook(id)` and sets `loading = true`.
4. `openLibrary.js` calls `https://openlibrary.org/works/OL45804W.json`.
5. The response goes through `normalizeBook` and becomes a unified object.
6. The page shows the cover and details, or an error message if the request failed.