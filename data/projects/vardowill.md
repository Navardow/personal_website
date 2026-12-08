# Portfolio

_A portfolio website, created to document my work and journey as a computer science student and aspiring software engineer._
_Built with no frameworks: just HTML, CSS, and JavaScript running natively in the browser._

## Stack

- _JavaScript_ (ES modules)
- _HTML_
- _CSS_
- _Marked_: Markdown to HTML conversion
- _Netlify_: hosting, serverless functions, and Blob storage

## Features

1. Single page application (SPA) with a custom router.
2. Content written in Markdown and indexed by a single `meta.json` file.
3. All pages fetched in parallel in the background on first load, then served from memory.
4. Light/dark theme that follows your system setting, remembers your choice, and animates with the View Transitions API.
5. A few UVa Online Judge and LeetCode stats, refreshed daily by scheduled serverless functions.

## How it works

**Content: `meta.json`**  
Everything the site shows is listed in `/data/meta.json`. Each project entry points to a Markdown
file and holds the data used to build its card:

- `file`: path to the Markdown write-up
- `title`, `summary`, `tags`, `image`: card contents
- `featured`: if `true`, the project also appears on the home page

Adding a new project means writing a `.md` file in `/data/projects/` and adding one entry to `meta.json`.
No HTML needed.

**Router**  
When the page loads, the router fetches every Markdown file in `meta.json` (plus About and Contact)
at the same time with `Promise.all`. Each file is converted to HTML with Marked and stored in a
routes table under a cleaned-up path, so `/data/projects/dotfiles.md` becomes `/projects/dotfiles`.

Clicks on any `.site-link` are intercepted. The router pushes the new path with the History API,
updates the page title, and swaps in the HTML for that route. The back and forward buttons are
handled through `popstate`. If a route is requested before the files finish loading, the router
waits until they're ready. Unknown paths get a 404 page with a button back home.

Deep links (e.g. visiting `/projects/dotfiles` directly) work because Netlify redirects every
path to `index.html`, and the router renders the matching route once it loads.

**Markdown rendering**  
Rendered pages are wrapped in a single `.prose` container that styles plain Markdown output,
and a small custom renderer lazy-loads images, so write-ups need no HTML or classes.

**Coding stats**  
In my spare time I work through *Competitive Programming 3* (its exercises are UVa Online Judge
problems) and solve LeetCode problems. It keeps my problem-solving in practice. The home page
has a small "On the side" section with a few numbers from both, and I didn't want to update
them by hand or have every page load hit those sites' APIs.

Neither site offers a simple embeddable widget, so the stats are collected server-side and cached.
The numbers come from four Netlify functions:

- `uva-refresh` / `leet-refresh`: run on a daily schedule, fetch my submissions from
  the uHunt API and the LeetCode GraphQL API, and cache the results in Netlify Blobs.
- `uva-stats` / `leet-stats`: serve the cached data at `/uva-stats` and `/leet-stats`.

The browser only reads the cache, so page loads never wait on (or hammer) third-party APIs.
Both requests run with `Promise.allSettled`, so if one fails, its row says the stats are unavailable
and the rest of the site still works.

## Design decisions

1. Parallel resource fetching once the initial page loads, so moving between pages is instant afterward.
2. No framework, for full control and creativity.
3. Vanilla stack, to experiment with core language and browser features.
4. Content kept separate from code: writing a new post shouldn't mean touching JavaScript.

## Running locally

    npm install
    npm run dev          # static site with live reload (browser-sync)
    npx netlify dev      # include the serverless stat functions

## Code

Link: https://www.github.com/navardow/personal_website

<p class="byline">Navardo Williams, Oct 21, 2026</p>
