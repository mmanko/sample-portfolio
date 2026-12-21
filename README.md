# SB Films sample site (demo for prospective clients)

Live: https://mmanko.github.io/sample-portfolio/

A multi-page photography and films site for SB Films with placeholder photos, prices and contact details.
Plain HTML, CSS and JavaScript, no build step needed to serve it, so it runs on GitHub Pages as is.

## Pages
- `index.html` Home: hero slideshow, marquees, categories, album strip, films, reviews, Instagram grid
- `portfolio.html` albums with category filters (`portfolio.html#prewedding` opens a category)
- `album.html?a=<slug>` one album: story, photo grid with full-screen viewer, next album
- `films.html`, `about.html`, `packages.html`, `contact.html`

## Where things live
- `js/data.js`: all content (albums, films, reviews, contact links). Edit this to change text, photos or links.
- `js/common.js`: header, footer, menu, light/dark switch, back-to-top, lightbox
- `js/pages.js`: what each page renders
- `css/site.css`: design (colours at the top)
- `tools/build_pages.py`: writes the HTML pages from one shared head. After editing it, or after changing CSS/JS, bump `V` and run:
```bash
/opt/homebrew/bin/python3 tools/build_pages.py
```
Bumping `V` makes visitors' browsers fetch the new CSS/JS instead of an old cached copy.

## Preview locally
```bash
cd code/sample-site && python3 -m http.server 8765
```
Then open http://localhost:8765

## Publish
Commit and `git push` to `main`; GitHub Pages updates in about a minute.
