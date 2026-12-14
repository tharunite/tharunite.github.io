# tharunite.github.io

The source of https://tharunite.github.io, Tharun Kumar's portfolio.

Hand-written HTML, CSS and JavaScript. No framework, no build step, no tracker.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page. Sections: hero, work, method, now, footer. |
| `styles.css` | All styling. One file, no preprocessor. |
| `app.js` | Project rendering, filters, reveal on scroll, the loss-surface canvas, the clock. |
| `data/projects.json` | The only place project content lives. |
| `fonts/` | Instrument Serif, Inter and JetBrains Mono, latin subsets, self-hosted. |
| `assets/og.png` | Link preview image. |

## Adding a project

Open `data/projects.json` and add one object to the `projects` array. The card order, the numbering, the filter chips and the hero count all follow from the array, so one entry is all it takes.

```json
{
  "id": "serving-benchmark",
  "name": "Serving benchmark",
  "category": "Systems",
  "what": "One or two sentences on what it is and how it is built.",
  "result": {
    "value": "1,240 req/s",
    "label": "what that number measures",
    "detail": "One or two sentences with the comparison or the caveat."
  },
  "spark": { "unit": "req/s", "labels": ["a", "b"], "values": [1240, 980], "highlight": 0 },
  "stack": ["Python", "FastAPI"],
  "repo": "https://github.com/tharunite/serving-benchmark"
}
```

Rules of the house:

- `result.value` is a real measured number copied from that repo's README or run log. Never an estimate.
- `result.detail` says what it is compared against, including when the comparison is unflattering.
- `spark` is optional. `values` are the numbers behind a chart in that repo, `highlight` is the index to draw in the accent colour.
- `category` groups the filter chips. A new category becomes a new chip on its own.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The project list is fetched at runtime, so open the page over HTTP rather than as a `file://` path.

## Notes

- Fonts are self-hosted woff2, latin subsets, all SIL Open Font License.
- Motion is CSS transitions plus one canvas. Everything respects `prefers-reduced-motion`.
- No analytics, no cookies, no external requests at runtime.
