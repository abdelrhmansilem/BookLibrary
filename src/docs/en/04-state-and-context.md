# 4. State and Context

## What is "state"?

Any value that changes over time and on which the interface must render differently. Examples in our project: the current language, the theme, the favourites list, the search result.

## Why Context and not Redux?

The shared values we have are few and simple. `Context` is built into React, needs no library and no setup, and is one concept that can be explained in a minute:

```jsx
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const value = { theme, setTheme };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

## The three providers

### I18nContext — language

- Holds the current language (`ar` or `en`).
- Sets `document.documentElement.lang` and `dir` on every change.
- Provides the `t(path)` function to translate any text.
- Reads the saved language from `localStorage`, and falls back to the browser language when none is stored.

### ThemeContext — theme

- Holds `light` or `dark`.
- Sets `data-theme` on the `html` element.
- The default comes from the user system setting `prefers-color-scheme`.

### FavouritesContext — favourites

- Holds an array of book ids.
- `toggleFavourite(id)` adds or removes.
- `isFavourite(id)` tells whether a book is saved.
- Every change is written to `localStorage` automatically.

## Local state

Not every piece of state is global. Example: the search text on the books page is local state inside the page via `useState`, and there is no reason to put it in Context because only one page needs it.

> Rule: lift state into Context only when more than one page needs it.

## localStorage and its limits

- The data belongs to one browser and one device, and is not synchronised.
- Private browsing may block writes, so every write is inside `try/catch`.
- The key is always prefixed with the name: `booklibrary.theme`, `booklibrary.lang`, `booklibrary.favourites`.