# Performance Swimming

A race training plan for one swimmer. Plain HTML, CSS and JS with no install and no build.

- `engine.js`: the plan engine, no interface code.
  Sessions are built by minutes, or to a chosen length in km that grows at most 10% a week. The plan page shows every session type at 2 to 6 km.
- `dash.js`: the dashboard and the sleep, food and cost pages. Food targets, food values and input checks sit in `Track`.
- `index.html`, `style.css`, `app.js`: the interface.
- `pool.js`: the poolside view, one set at a time with a send-off clock, rep times and a score against the target.
- `film.js`: the opening film, four shots built from the photos and rendered live (WebGL), with a pause button.
- `ve.js`: the race diagram, drawn on canvas and driven by scrolling.
- `vi.js`: the Vietnamese version. The app and engine speak English; this file translates the page as it is drawn and handles the EN/VI switch. When you change an English sentence, change its line here too.
- The photos (`.webp`) are AI-generated and show no real people.
- Run locally: `python3 -m http.server`, then open http://localhost:8000
- Test the engine: `node --test`

Profile and log stay in the browser's `localStorage`. Do not commit `.json` backup files to this repo.
