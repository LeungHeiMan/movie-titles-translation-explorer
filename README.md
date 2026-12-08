# Hong Kong Western Film Title Translations (1950–2025) — Web Explorer

## Files Included
- `index.html` — Bilingual (English / Traditional Chinese) web interface with audience perspectives, codebook explorer, 3 D3.js charts, and search/filter table.
- `styles.css` — Responsive cinema-archive visual theme.
- `app.js` — Interactive D3.js v7 visualizations, live bilingual toggle (`EN` / `繁中`), and multi-faceted corpus filtering.
- `corpus.json` — Clean 550-entry JSON dataset exported from `corpus.xlsx`, including `is_famous_example` (`true` for IDs 501–550) and `human_checked` flags.

## How to Run Locally on macOS
Because browsers block `fetch('corpus.json')` over `file://`, start a local server in this folder:

```bash
cd hk_movie_titles_web
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
