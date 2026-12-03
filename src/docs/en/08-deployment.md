# 8. Deploying on Vercel

## Steps

1. The repo is on GitHub: `abdelrhmansilem/BookLibrary`.
2. Sign in to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Pick the repo; Vercel detects automatically that it is a Vite project.
4. Confirm the settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Deploy**. The first deployment takes about two minutes.
6. Every `git push` to `main` redeploys automatically.

## The vercel.json file

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Without this line, opening an internal link such as `/books/OL45804W` directly returns a 404 from the server, because the server has no file with that name. The rule sends every request back to `index.html`, and React Router handles the rendering.

## The difference between dev and build

| | dev | build |
|---|---|---|
| Command | `npm run dev` | `npm run build` |
| Speed | instant, with hot reload | minified and optimised |
| Use | development | production |

Before any submission: `npm run build` then `npm run preview` to make sure the final version works.

## Pre-deployment checklist

- `npm run build` finishes without errors.
- There are no keys or secrets in the repo.
- All pages work after a reload (the rewrites test).
- The theme and language persist after a page reload.
- The link works on mobile.

## Troubleshooting

- **404 when opening an internal page** → make sure `vercel.json` exists.
- **Blank screen** → open the Console; it is usually a wrong import path with an uppercase or lowercase letter.
- **Data does not appear** → Open Library may be slow; try the "Try again" button.