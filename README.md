# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm test`                | Checks that local blog cover images exist in `public/` |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Blog posts live in `src/content/blog/`. Their `image` frontmatter uses root-relative
URLs such as `/images/blog-conversa.jpg`, served from `public/images/`.
The build runs the image check first so missing cover assets cannot silently ship.

Blog cover delivery copies live in `public/images/blog-optimized/` as WebP files
up to 1200px wide; the original photos remain in `public/images/`. Home/blog grids
reserve their image area and load covers lazily. Article images use intrinsic
dimensions from `src/data/blogImages.json` to avoid layout jumps. Regenerate the
copies and metadata with `python3 scripts/optimize-blog-images.py` (requires Pillow).

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
