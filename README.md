# brolinr.github.io

Personal portfolio of Brolin Remunyanga, full-stack developer in Harare, Zimbabwe.

The site is a Ruby console: type or click `Brolin.now`, `Brolin.projects`, `Brolin.stack` or `Brolin.contact` and it answers.

Live at: https://brolinr.github.io

## What is in this repo

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: markup, styles and a small script. No build step, no dependencies. |
| `README.md` | This file. |

Fonts (Bricolage Grotesque, JetBrains Mono, Inter) load from Google Fonts. Everything else is self-contained.

## Publish it with GitHub Pages

1. Create a **public** repository named exactly `brolinr.github.io` (your username, then `.github.io`).
2. Upload `index.html` and `README.md` to the repository root (drag and drop works on the repo page), then commit.
3. Open **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then save.
4. Wait a minute or two. The site appears at `https://brolinr.github.io`.

To update the site later, edit `index.html` and commit. Pages redeploys on its own.

### Use a different repository name

If you would rather keep the repo named something else, such as `portfolio`, the site is served at `https://brolinr.github.io/portfolio/`. Everything in `index.html` uses relative or absolute external links, so it works from a subfolder too.

### Custom domain (optional)

Add your domain under **Settings > Pages > Custom domain**, then create the DNS record your registrar needs (GitHub's Pages documentation lists them). Turn on **Enforce HTTPS** once it is available.

## Preview locally

Open `index.html` in a browser. Or run a tiny server from this folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing guide

Search `index.html` for these to change content:

- **Hero text:** the `<h1 class="hero-h">` near the top.
- **Terminal output:** blocks marked `data-cmd="now"`, `"projects"`, `"stack"` and `"contact"`.
- **Projects:** the `<article class="card">` elements under `id="work"`. Copy one to add another.
- **Experience:** the rows under `id="log"`.
- **Email and links:** search for `remunyangabrolin@gmail.com`, `github.com/brolinr` and `linkedin.com/in/brolin-remunyanga`.
- **Colours:** ink `#16130F`, paper `#F4F0E8`, ruby `#C81E34`, lime `#E8FF59`.

## Accessibility notes

- Motion (the ticker, the fade-in of terminal output, the blinking caret, card hover) turns off for visitors who prefer reduced motion.
- The command buttons are real `<button>` elements and report their pressed state.
- The layout wraps down to phone width.

## Before you share it

- Check every link opens (the project and employer links especially).
- Keep client names, keys and private details out of this public repo.
- Update the footer year and the experience dates when they change.
