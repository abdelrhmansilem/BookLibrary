# 3. Routing

We use **React Router 7** to navigate between pages inside a single-page application (SPA): the browser does not request a new page from the server; it only swaps the rendered component.

## Route table

| Route | Page |
|---|---|
| `/` | Home |
| `/books` | Books |
| `/books/:id` | BookDetails |
| `/categories` | Categories |
| `/about` | About |
| `/contact` | Contact |
| `/docs` | DocsPage |
| `*` | NotFound |

## Where is everything defined?

In `src/App.jsx`:

```jsx
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/books" element={<Books />} />
    <Route path="/books/:id" element={<BookDetails />} />
    ...
  </Route>
</Routes>
```

`Layout` is a parent route without a `path`, and it contains an `Outlet`. That means the navbar and footer appear on every page, and only the content changes.

## The active link

We use `NavLink` instead of `Link` because it passes `isActive` automatically:

```jsx
<NavLink className={({ isActive }) => isActive ? styles.active : styles.link} to="/books">
```

## Reading values from the URL

The books page reads `q` and `subject` from the address:

```jsx
const [searchParams, setSearchParams] = useSearchParams();
const subject = searchParams.get("subject") ?? "";
```

The benefit: a link such as `/books?subject=history` is shareable and opens the same result.

## 404

The `*` route catches any unknown link and shows a clear page with a back button, instead of a blank screen.

## A common problem on Vercel

When the user opens `/books/OL45804W` directly, the request goes to the server, which does not know that file. The fix is in `vercel.json`:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

So the server always returns `index.html`, and React Router handles the rest.