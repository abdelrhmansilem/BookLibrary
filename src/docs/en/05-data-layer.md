# 5. The Data Layer and Open Library

## The rule

Every network call in the project lives in one file: `src/services/openLibrary.js`. There is no `fetch` in any component.

## Why Open Library?

- Real data for world books (from the Internet Archive).
- No API key and no registration needed.
- It supports CORS, so the browser can talk to it directly.
- Completely free.

## Available functions

### `searchBooks({ query, subject, page, signal })`

```js
const { books, total } = await searchBooks({ query: "tolkien", page: 1 });
```

- Builds the query: `q=tolkien` or `q=subject:"history"` or both together.
- Uses `URLSearchParams` to encode the URL correctly.
- Requests only the fields we display, so the response is smaller and faster.
- Returns `{ books, total, page }`.

### `getTrendingBooks(limit, { signal })`

Fetches the popular books on the home page from `/trending/daily.json`. If the request fails we fall back to a general search within the `fiction` subject, so the home page never appears empty.

### `getBook(id)`

Fetches the details of a single work from `/works/{id}.json`, including its description and subjects.

## Normalization

The Open Library API returns different shapes: the description may be a string or an object `{ value }`, covers may be `cover_i` or `covers`, and some books have no author.

`normalizeBook()` turns all of that into one stable shape:

```js
{ id, title, author, year, cover, description, subjects }
```

The benefit: every component deals with one shape only, and we do not repeat "if this is missing use that" on every page.

## Error handling

- `AbortController` cancels the request when leaving the page, so we never update the state of a component that no longer exists.
- A 12-second timer prevents an endless wait.
- Errors are classified: `timeout`, `network`, `not-found`, `http`. The page chooses the right message.
- Every page shows at least three states: loading, an error with a retry button, and empty.

## Why debounce?

If we sent a request on every character the user types, we would fire 10 requests in under two seconds. `useDebounce` delays running the search until the user stops typing for 450 milliseconds.

## Covers

```
https://covers.openlibrary.org/b/id/{cover_i}-M.jpg
```

The letters: `S` small, `M` medium, `L` large. A large share of books have no cover, so `BookCover` shows an elegant fallback instead of a broken image.