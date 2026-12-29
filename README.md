# Canvas

An Excalidraw canvas built with Next.js and exported as a static site for GitHub Pages.

## Development

```sh
npm install
npm run dev
```

`npm run build` creates the site in `out/` and copies Excalidraw's assets into the export.
The Pages workflow deploys that directory from `main`; `public/CNAME` configures
`canvas.matusenco.com`.
