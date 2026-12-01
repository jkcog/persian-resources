# persian-resources — Persian Learning Center

The gateway site for a small ecosystem of free, browser-based Persian/Farsi
learning tools. **[View the page](https://jkcog.github.io/persian-resources/)**.

![Learning path](screenshots/hub.png)

## What's here

This is no longer just a links page — it's the hub tying the ecosystem
together, with three pages:

- **`/` — Your learning path.** Cards for the whole ecosystem —
  [Harf Bezan](https://github.com/jkcog/harf-bezan) (speak colloquially),
  [Noghteh](https://github.com/jkcog/noghteh) (read the alphabet),
  [Benevis](https://github.com/jkcog/benevis) (write it by hand and type
  it), [Dastur](https://github.com/jkcog/dastur) (formal grammar), and
  [Finglish Subs](https://github.com/jkcog/finglish-subs) (immerse via
  YouTube) — in no particular required order; the lede suggests Harf Bezan
  as a good starting point if you mainly want to speak, but jump in
  anywhere. Each card shows a **real progress readout** pulled from that
  app's own `localStorage`, since every `jkcog.github.io/*` app shares one
  browser origin.
  ([Loghat](https://github.com/jkcog/loghat), a Persian↔English dictionary,
  is left off this list for now — its formal/colloquial register tagging
  isn't accurate enough yet to be useful. It'll come back once that's
  sorted out.)
- **`/calendar.html` — Numbers, dates & calendar.** Persian number names
  0–100, days of the week, phrases for talking about days and telling the
  time, and a Gregorian ↔ Solar Hijri (Jalaali) date converter, computed
  locally with no network call (see [`src/jalaali.js`](src/jalaali.js)).
  Jalaali dates render with Persian-script digits (`۱۴۰۳`), not Latin ones.
- **`/about.html` — About.** Why the ecosystem teaches formal (Dastur) and
  colloquial (Harf Bezan) Persian as two separate tracks, with a few
  concrete example-phrase contrasts.

![Numbers, calendar converter and day/time vocabulary](screenshots/calendar.png)
![Formal vs. colloquial register](screenshots/about.png)

## Reading other apps' progress

`jkcog.github.io/noghteh/`, `/harf-bezan/`, `/dastur/`, `/benevis/` and
`/persian-resources/` are all paths on the same origin
(`jkcog.github.io`), so this page reads their progress directly from
`localStorage` — no API, no iframe, no postMessage (see
[`src/progress.js`](src/progress.js)):

| App | Key | Shape | Shown as |
|---|---|---|---|
| noghteh | `noghteh_mastery` | `{ [word]: masteryLevel }` | `<practiced>/276 words practiced` |
| harf-bezan | `hb_done` | `{ [lessonId]: { at, missed, total } }` | `<done>/6 lessons done` |
| dastur | `dastur_progress` | `{ [topicId]: { attempted, correct, mastered } }` | `<mastered>/10 topics mastered` |
| benevis | `benevis_progress` | `{ [itemId]: { attempts, bestScore, mastered } }` | `<mastered>/<attempted> items mastered` |

`dastur` and `benevis` are private repos as of this writing, so they
aren't live at `jkcog.github.io` yet and their keys are simply absent.
Every reader in `src/progress.js` is wrapped so a missing key, malformed
JSON, or `localStorage` being unavailable at all degrades to
`{ available: false }` instead of throwing — the UI then shows a neutral
"not started yet" state rather than an error. `finglish-subs` is a Chrome
extension, not a web page, so its card links out to the Chrome Web Store
instead of showing progress.

(`src/progress.js` still has `getLoghatFavorites()`, unused for now since
Loghat isn't on the learning path — left in place since it's small, tested,
and ready to wire back in.)

## Tech

Previously pure static HTML; now a minimal [Vite](https://vite.dev) build
(multi-page: `index.html`, `calendar.html`, `about.html`) so number/calendar
code can import [`persian-core`](https://github.com/jkcog/persian-core) as a
clean ESM module, same as `noghteh` and `harf-bezan` do. Still no framework,
no CSS build step beyond Vite's own bundling, and the output is plain
static files deployable anywhere.

```
npm install
npm run dev      # local dev server
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
npm run lint
npm run test:ci  # vitest — calendar conversion, progress readers
```

### Calendar conversion

`src/jalaali.js` implements the standard Borkowski/jalaali-js Gregorian ↔
Solar Hijri algorithm in plain JS (no dependency, no network call).
`src/jalaali.test.js` checks it against known reference dates, including a
round-trip sweep across 120 years:

- `1979-03-21` ⇄ `1358-01-01` (Nowruz, the 1979 revolution year)
- `2024-03-20` ⇄ `1403-01-01` (Nowruz, a recent leap year)
- `2026-11-30` ⇄ `1405-09-09`
- `1970-01-01` ⇄ `1348-10-11` (Unix epoch)
- 1403 correctly flagged as a Jalaali leap year (30-day Esfand), 1404 as not (29 days)

## Deploying

GitHub Pages currently serves this repo via **Settings → Pages → Deploy from
a branch → `main` / `(root)`**, which only works for plain static files at
the repo root. Since this branch adds a build step, merging it to `main`
will need the Pages source switched to deploy from the `gh-pages` branch
that `.github/workflows/deploy.yaml` publishes to (same pattern as
`noghteh`'s workflow) — do this once, after merge, before the new build
goes live: **Settings → Pages → Build and deployment → Source: Deploy from
a branch → Branch: `gh-pages` / `(root)`**.

## Credits

[persian-core](https://github.com/jkcog/persian-core) is the shared,
dependency-free lexicon and romanization library several apps in this
ecosystem depend on. MIT licensed, like the rest of this ecosystem.
