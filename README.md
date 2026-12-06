# rihankalal.github.io/portfolio

Rihan Kalal's portfolio. The home page is a giant name with a few of Rihan's things perched on the letters, the line "I break things on purpose", and four case studies, each opening with a measured result. Every project has its own page with the problem, the approach, how it's built and the numbers.

Plain HTML, CSS and JavaScript. No build step and no dependencies apart from two Google Fonts (Bricolage Grotesque and IBM Plex Mono).

## Files

| Path | What's in it |
| --- | --- |
| `index.html` | Home: hero, work list, about, contact. |
| `work/*.html` | One case study per project: `guardrail`, `game-bug-hunt`, `tracebook`, `phishing`. |
| `404.html` | "Out of bounds" page. GitHub Pages serves it for any unknown URL. |
| `css/base.css` | Colours, spacing scale (8 px steps), type, buttons, focus styles, header and footer, reduced-motion rules. |
| `css/home.css` | Hero, stickers, work list, about and contact. |
| `css/case.css` | Case-study page layout and reading-progress bar. |
| `css/components.css` | Before/after slider, architecture flow, leak table, bug tickets, facts, video slots. |
| `js/compare.js` | The before/after slider and GuardRail's attack-type tabs. Works with mouse, touch and arrow keys. |
| `js/footage.js` | Lazy-loads project videos. |
| `js/page.js` | Reading-progress bar on case-study pages. |
| `assets/Rihan-Kalal-Resume.pdf` | Public resume. Phone number and address are removed; keep it that way. |
| `assets/img/og.png` | 1200×630 link preview for LinkedIn, WhatsApp, etc. |

## Colours

Pitch green `#0f3d2e` for the page, chalk `#eef3e8` for text, and lime `#d4f25a` only for the point: "on purpose", the final results and focus rings.

## Swapping the stickers for real photos

The controller, laptop, cricket ball and football in the hero are inline SVG drawings (`.sticker` in `index.html`). To use photos instead, cut each object out with a transparent background, save it as a PNG or WebP in `assets/img/`, and replace the `<svg>` with an `<img class="sticker sticker--pad" src="..." alt="" aria-hidden="true">`. The size and position classes stay the same.

## Adding a project video

Each case-study page has a hidden `<figure class="footage">`. To turn one on:

1. Record a 10 to 20 second screen capture with no audio. Export it as MP4 (H.264), 1280 px wide, under about 3 MB.
2. Save it as `assets/video/<name>.mp4` (the page's file name, such as `guardrail`), plus a still frame as `assets/video/<name>.webp`.
3. Remove the `hidden` attribute from that page's `<figure class="footage">`.

The video only downloads when it's about to scroll into view, plays muted while visible and pauses when it isn't. Visitors who turn on reduced motion see the still frame with play controls instead.

## Adding repo links

Add a line to a case study's `<dl class="study__meta">`:

```html
<div><dt>Source</dt><dd><a href="https://github.com/rihankalal/tracebook">github.com/rihankalal/tracebook</a></dd></div>
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The 404 page uses `/portfolio/` paths, so it only looks right once deployed.

## Deploy

GitHub Pages, from the `main` branch, `/ (root)` folder: **Settings → Pages → Deploy from a branch**.
