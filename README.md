# Sample portfolio site (demo for prospective clients)

A one-page photography and films portfolio for SB Films (sbfilms.in), with placeholder photos and contact details.
Plain HTML, CSS and JavaScript: no build step, so it runs on GitHub Pages as is.

Photos are Lorem Picsum placeholders and the sample film is a CC0 clip from MDN.
Phone numbers and emails are fake. Swap in real content per client.

## Files
- `index.html`: all sections (hero, portfolio, films, about, testimonials, packages, contact)
- `styles.css`: design (colours at the top in `:root`)
- `script.js`: gallery list, category filters, lightbox, click-to-play films, WhatsApp enquiry form
- `.nojekyll`: tells GitHub Pages to serve files as they are

## Preview locally
```bash
cd code/sample-site && python3 -m http.server 8765
```
Then open http://localhost:8765

## Publish to GitHub Pages
1. On github.com, create a new **public** repository (free GitHub Pages needs public), without a README.
2. From this folder:
```bash
git init -b main
git add .
git commit -m "Sample portfolio site"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```
3. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`, Save.
4. After a minute the site is live at `https://<user>.github.io/<repo>/`.
