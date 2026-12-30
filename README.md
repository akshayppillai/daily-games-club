# Daily Games Club

A one-page directory of daily web puzzle games: word games, geography, trivia, numbers, logic. Each game opens in its own tab. Anyone can add a game to the shared list; only the owner can remove one.

Live: https://daily-games-club.akshayppillai.workers.dev

## What's in here

- `worker.js` — the whole server. Serves the page, a small JSON API (`/api/games` GET/POST/DELETE, `/api/unlock`, `/api/logout`, `/api/session`), and the owner login.
- `public/index.html` — the page itself. HTML, CSS and the client-side JS in one file, no build step.
- `games-seed.json` — the game list from the live site in the format `wrangler kv bulk put` expects. Useful for starting your own copy with the same games; the 10 original games are hard-coded in `worker.js` and don't need it.
- `wrangler.toml` — config: one KV namespace bound as `GAMES`, the page bound as `ASSETS`.

## How it works

- Added games live in Workers KV. Each is a key `g:<timestamp>:<random>`; a `snapshot` key caches the sorted list so a page load is one read instead of hundreds.
- The 10 original games are hard-coded in `worker.js` as `BUILTINS`.
- Removing one of those hides it through a `hidden` key in KV, so the code stays as it is.
- Owner mode: `POST /api/unlock` with the owner password sets an HttpOnly cookie holding a SHA-256 hash of the password plus a fixed salt. `/api/session` reports whether the cookie matches, and deleting a game requires it.

## Run your own copy

You need Node 18+, a Cloudflare account, and wrangler.

1. `npx wrangler login`
2. `npx wrangler kv namespace create GAMES` and put the id it prints into `wrangler.toml`.
3. `npx wrangler secret put OWNER_PASSWORD` and type the password you want for owner mode.
4. Optional, to start with the same games: `npx wrangler kv bulk put games-seed.json --namespace-id <the id from step 2> --remote`
5. `npx wrangler deploy`

The Worker is deployed with `compatibility_date = "2025-01-01"` and needs the `ASSETS` binding, so keep the `[assets]` block in `wrangler.toml`.

## What the site stores, and what it does not

**It collects nothing about visitors.** No analytics, no tracking pixels, no third-party scripts or fonts, no cookies for ordinary visitors, and no logging of IP addresses or user agents. The page makes no external requests except the thumbnail images the games' own sites publish and the links people click.

**It does store content.** The shared list of games: name, link, category, genre, one-line description, thumbnail URL, and when it was added. That list is public, and the add-a-game form is open to anyone who finds the site, so anyone can write to it. Only the owner can remove a game.

**The owner cookie.** Signing in with the owner password sets one cookie (`dgc_o`, HttpOnly, Secure, 30 days) in that person's browser. Ordinary visitors never get it.

**In the visitor's own browser.** `localStorage` keeps the light/dark theme choice and a cached copy of the game list so the page opens fast. Both stay on the device; neither is sent anywhere.

**One outbound request.** When someone adds a game, the Worker fetches that game's page once to read its title image and description. The request goes from Cloudflare to the game's own site and carries nothing about the person who added it.

## Licence

MIT. See [LICENSE](LICENSE). You can use, change, sell and redistribute this, as long as the copyright notice stays.
