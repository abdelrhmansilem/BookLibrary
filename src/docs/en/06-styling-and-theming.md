# 6. Styling and Theming

## The design system

All colours, spacing and borders live in one file: `src/styles/variables.css`. Components use the variables and never write raw values:

```css
.card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
```

## How does dark mode work?

We have two sets of values: one on `:root` (light) and another on `[data-theme="dark"]` (dark). `ThemeContext` changes the attribute on the `html` element:

```js
document.documentElement.setAttribute("data-theme", theme);
```

So every variable flips instantly, without re-rendering any component and without any colour logic in JavaScript.

## CSS Modules

Every component has a `.module.css` file next to it:

```jsx
import styles from "./BookCard.module.css";
<article className={styles.card}>
```

Vite generates unique class names, so styles never collide between components, and we get automatic isolation with no configuration.

## RTL and LTR

We use logical properties instead of `left` and `right`:

- `margin-inline-start` instead of `margin-left`.
- `padding-inline` instead of `padding-left` and `padding-right`.
- `inset-inline-end` instead of `right`.

When `dir` switches on `html`, the whole interface flips without editing any CSS file.

Icons that point in a direction (such as the arrow) are mirrored with:

```css
:root[dir="rtl"] .flip-rtl { transform: scaleX(-1); }
```

## Fonts

- Arabic: **Cairo**.
- English: **Inter**.
- Loaded from Google Fonts with `display=swap` so text never stops appearing.

The font is selected via `:root[lang="ar"] body`, so switching the language switches the font automatically.

## Responsiveness

The design starts from mobile:

- Below 600px: two columns of books.
- 600px: three columns.
- 900px: four columns and a full navbar.
- 1200px: five columns.

## Accessibility

- Every image has `alt`, and every field has a `label`.
- A button that contains only an icon has an `aria-label`.
- `:focus-visible` is clear on every element.
- Contrast is met in both themes.