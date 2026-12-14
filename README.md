# maxhorstmann.net

Personal site and blog, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```sh
npm install
npm run dev      # http://localhost:4321, live reload
npm run build    # type-check + build to dist/
npm run preview  # serve dist/
```

- Posts live in `src/content/posts/YYYY-MM-DD-slug.md` (or `.mdx`). The file name determines the URL:
  `/blog/YYYY/MM/DD/slug/`, the same permalinks the old Jekyll site used.
- Front matter: `title`, `date`, `summary`, `tags`, optional `draft: true`.
- Static files (images) are in `public/`.
