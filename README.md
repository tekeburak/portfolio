# perf-demo-site

A deliberately slow single-page portfolio used as the target site in the
[managed-kanban](https://github.com/tekeburak/managed-kanban) performance
ticket demo.

Live site: https://tekeburak.github.io/perf-demo-site/

The known performance issues are intentional. They give the agent a clear
audit target. They include — but are not limited to:

- 9 MB unoptimized PNG hero image, eager-loaded, no `srcset`, no `width`/`height`
- Three additional 3.7 MB PNG project tiles, no lazy-loading
- Four render-blocking stylesheets in `<head>` (including a `print.css` with
  no `media="print"` attribute)
- Google Fonts loaded synchronously with `display=block` and every weight
- Three synchronous render-blocking `<script>` tags in `<head>`
- A "heavy init" script that synchronously sorts 8000 dummy items
- No `<meta name="viewport">` for mobile
- No `<meta name="description">`
- No image compression, no AVIF/WebP variants
- No HTTP caching configured (GitHub Pages defaults only)

Run a Lighthouse audit, watch the score start low, then watch what the
agent reports.
