# Performance Swimming

A race training plan for one swimmer. Plain HTML, CSS and JS with no install and no build.

- `engine.js`: the plan engine, no interface code.
- `index.html`, `style.css`, `app.js`: the interface. `water.js`: gentle ripples in the photos (WebGL).
- `ve.js`: the race diagram, drawn on canvas.
- The photos (`.webp`) are AI-generated and show no real people.
- Run locally: `python3 -m http.server`, then open http://localhost:8000
- Test the engine: `node --test`

Profile and log stay in the browser's `localStorage`. Do not commit `.json` backup files to this repo.
