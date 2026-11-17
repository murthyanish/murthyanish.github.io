# Anish Murthy — Portfolio

Static site, no build step. Open `index.html` through any static server (or GitHub Pages).

## Editing content
Everything lives in `js/data.js`:
- `profile` — name, intro, about text, email, résumé path, social links
- `engines` — each engine has a hero video and a list of `features`; each feature has a title, summary, bullet details, tags and media (first item is shown large, the rest as thumbnails)
- `games` — cover, trailer, summary, "What I built" list, screenshots, links

Delete the two `sample: true` game entries once your real ones are in.

## Media
Drop files into `assets/` at the paths listed in `data.js`. Until a file exists, the site shows a placeholder tile with the expected path.
- Videos: H.264 `.mp4`, ideally under ~30 MB. For long trailers, use `{ youtube: "VIDEO_ID" }` instead.
- Short feature clips: add `loop: true` to autoplay muted on loop (a lighter alternative to GIFs).
- Images: `.jpg`/`.webp`, around 1920px wide for heroes, 1280px for screenshots.
- Résumé: `assets/Anish_Murthy_Resume.pdf`

## Links
Every page has a shareable URL: `#vulkan`, `#laureleye`, `#laureleye-deferred` (jumps to a feature), `#bounce-back`, etc.

## Local preview
    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy (GitHub Pages)
Push this folder to a repo named `<username>.github.io` and enable Pages on the main branch.
