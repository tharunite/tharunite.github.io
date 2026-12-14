# tharunite.github.io

The source of https://tharunite.github.io, Tharun Kumar's portfolio.

Hand-written HTML, CSS and JavaScript. No framework, no build step, no tracker.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page: hero, about, work, education, certifications, tools, contact, footer. |
| `styles.css` | All styling. |
| `app.js` | Renders the work list, fades cards in on scroll. |
| `data/projects.json` | The only place project content lives. |
| `fonts/` | Instrument Serif and Inter, latin subset, self-hosted. |
| `assets/og.png` | Link preview image. |

## Adding a project

Open `data/projects.json` and add one object to the `projects` array. Order in the file is order on the page.

```json
{
  "name": "Serving benchmark",
  "line": "One sentence on what it is.",
  "number": "3,280 req/s at p50 0.30 ms",
  "stack": "Python, ONNX Runtime",
  "repo": "https://github.com/tharunite/serving-benchmark"
}
```

- `number` is a measured value copied from that repo's README or run log. Never an estimate.
- `line` is one sentence. If it needs two, the sentence is doing too much.
- `stack` is a short comma list.

Then delete the matching name from the "Three more in the pipeline" line in `index.html` once that repo is public.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

The work list is fetched at runtime, so open the page over HTTP rather than as a `file://` path.

## Editing the about and tools sections

Those live in `index.html` as definition lists (`<dl class="facts">`). Each row is one `<div class="fact">` with a `<dt>` label and a `<dd>` sentence. Certifications are the same shape: one row per group, with a list inside the `<dd>`.

## Notes

- Fonts are self-hosted woff2, latin subset, SIL Open Font License.
- No analytics, no cookies, no external requests at runtime.
