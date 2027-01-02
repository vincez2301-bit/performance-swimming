# Performance Swimming

A race training plan for one swimmer. Plain HTML, CSS and JS with no install and no build.

- `engine.js`: the plan engine, no interface code.
  Sessions are built by minutes, or to a chosen length in km that grows at most 10% a week. The plan page shows every session type at 2 to 6 km.
- `dash.js`: the dashboard and the sleep, food and cost pages. Food targets, food values and input checks sit in `Track`.
- `index.html`, `style.css`, `app.js`: the interface.
- `pool.js`: the poolside view, one set at a time with a send-off clock, rep times and a score against the target.
- `film.js`: the opening film, four shots rendered live (WebGL) with a pause button. The first is the start of a final: the stands and spectators in `arena.webp` are drawn by code around the pool photo, and `film.js` adds movement and camera flashes.
- `vi.js`: the Vietnamese version. The app and engine speak English; this file translates the page as it is drawn and handles the EN/VI switch. When you change an English sentence, change its line here too.
- `k-fly/back/breast/free.webp`: the four strokes on the home page. `uon-song.webp`: the underwater dolphin kick (film, last section of the home page). `dong-ho.webp`: the coach's stopwatch on the Coaches page; `dong-ho-phim.webp` is the same photo with an empty screen, and `film.js` draws the running digits.
- `a-*.webp`: photos on the home page cards (`PH` in `home.js`). The same photo sits faintly behind the top of each page (`--ph` in `style.css`); `a-bien.webp` is also the background of the Journey map.
- Colour: one palette, set at the end of `style.css`. Blue for water and training, gold for daily life and medals, red for effort and the one thing that matters now, ice blue for learning, navy for the rest. Zones 1 to 5 run grey, blue, gold, coral, red. Do not add a colour per page.
- The photos (`.webp`) are AI-generated and show no real people.
- Run locally: `python3 -m http.server`, then open http://localhost:8000
- Test the engine: `node --test`

Profile and log stay in the browser's `localStorage`. Do not commit `.json` backup files to this repo.

## One screen per page

- `start.js`: sets up a plan by tapping, eight questions, one a screen. It fills the same fields as the profile.
- `trip.js`: the journey page (total distance along the seven channels of the Oceans Seven, weeks in a row, medals) and the screen shown after a session is saved. `test/trip.test.js` covers the counting.
- `page.js`: inside a page, tabs switch panels and rows of cards slide sideways (the sets of a session open in place instead), so each page fits one screen. `data-p` is the tab on computers, `data-m` the tab on phones, `*` is always shown. Long lists scroll inside their card.
- `lab.js`: training science calculations (session load, intensity split, CSS trend, stroke rate and length, 7 days against the 3 weeks before). Pure functions, tested in `test/lab.test.js`.
- `labui.js`: draws those numbers in Progress. Sources are linked in the "i" notes. The acute to chronic load ratio is left out on purpose.

## Fitting the plan to the swimmer

- `tune.js`: the dialog that sets pace and send-off, for one session or from now on. The numbers go into the profile (`so`, `fk`, `rk`, `rr`, `fitAt`) or the log (`logs[date].fx`).
- After a session the swimmer says how the send-offs went (`logs[date].fit`). Kept twice in a row takes 5 s off, missed some adds 5 s, missed most adds 10 s. These steps are this site's own convention.
- Main sets rotate week by week (`more` in `engine.js`); `logs[date].alt` steps to the next one.
- `sets.js`: the set library: sets published by or about coaches and swimmers, each with its source and the original numbers. A `?` before a source means only a search summary of it was read. `Swim.library()` turns one into a full session for this swimmer. An entry with `full` is a whole session, block by block, not only a main set. A few also join the weekly rotation (`Sets.PLAN`).
- `setsui.js`: the library page, one set in detail, and logging a swim that is not in the plan. `logs[date].lib` puts a set on one day; own swims are saved like plan sessions (`logs[date].snap`), with intensity estimated from the kind of swim.
- `dive.js`: the swim start as numbers: a simulated model start (posed joints, centre of mass in free flight), the measuring of a real start from tapped points, and the advice. Tested in `test/dive.test.js`.
- `diveui.js`: the Start analysis page. A chosen video or photo is read in the browser only and never stored; the results go to `dives` in the saved data. Its CSS classes start with `x-` because short names are already taken.
- `dfig.js`: the moving drill diagrams, drawn in code.
