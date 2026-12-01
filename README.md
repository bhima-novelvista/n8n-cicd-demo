# n8n CI/CD demo site

A small static website (HTML, CSS, a little JavaScript) that an **n8n workflow** tests and deploys to **GitHub Pages** every time you push to `main`.

```
index.html        the page
style.css         all styles; change --accent to see a deploy
app.js            reads build-info.json and shows which build is live
assets/logo.svg   logo and favicon
.nojekyll         tells GitHub Pages to serve the files as they are
```

## How it ships

1. You push to `main`.
2. GitHub calls the n8n webhook. n8n downloads the files at that commit and runs the checks.
3. If every check passes, n8n points the `gh-pages` branch at the tested commit and adds `build-info.json`.
4. GitHub Pages publishes `gh-pages`. n8n reads the live `build-info.json` to confirm the new build is online, then marks the commit green.

Each run appears on the n8n pipeline dashboard, and the commit gets an `n8n / ci-cd` status on GitHub.

## The checks

| # | Check | Fails the build? |
|---|---|---|
| 1 | `index.html` exists at the repo root | yes |
| 2 | Every page starts with `<!DOCTYPE html>` | yes |
| 3 | Every page has a non-empty `<title>` | yes |
| 4 | Every `<html>` tag has a `lang` attribute | yes |
| 5 | Every page has a viewport `<meta>` tag | yes |
| 6 | Every `<img>` has an `alt` attribute | yes |
| 7 | Every local link and file reference (`href`, `src`) points to a file in the commit | yes |
| 8 | Container tags (`div`, `section`, `ul`, ...) are opened and closed the same number of times | yes |
| 9 | Every CSS file has balanced `{ }` braces | yes |
| 10 | The site is under the size budget (300 KB by default) | yes |
| 11 | `build-info.json` is not committed (the pipeline writes it) | yes |
| 12 | No `console.log` or `debugger` left in JavaScript | warning only |

## Try it

- **Green build:** change `--accent` in `style.css`, commit and push. The page changes colour about two minutes later.
- **Red build:** add `<a href="missing.html">` to `index.html`, or delete an image's `alt` text, and push. The tests fail, the commit turns red, and the live site stays on the last good build.
- **Skip the pipeline:** put `[skip ci]` in the commit message.

Do not commit a file called `build-info.json`; the pipeline creates it on the `gh-pages` branch.


--By Bhimashankar
