var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
var __defProp22 = Object.defineProperty;
var __name22 = /* @__PURE__ */ __name2((target, value) => __defProp22(target, "name", { value, configurable: true }), "__name");
var __defProp222 = Object.defineProperty;
var __name222 = /* @__PURE__ */ __name22((target, value) => __defProp222(target, "name", { value, configurable: true }), "__name");
var MAX_GAMES = 500;
var MAX_NAME = 60;
var MAX_DESC = 140;
var CATS = ["Daily", "Play anytime"];
var GENRES = ["Word games", "Trivia & guessing", "Geography & maps", "Gaming & fandom", "Numbers & prices", "Logic & mystery", "Senses & perception", "Play anytime"];
var BUILTINS = [
  {
    "id": "builtin:1",
    "name": "Krillion",
    "url": "https://krillion.io/",
    "cat": "Daily",
    "genre": "Trivia & guessing",
    "desc": "Seven prompts, 25 seconds each. The rarer your answer, the deeper you dive.",
    "thumb": "https://krillion.io/og.png",
    "icon": null
  },
  {
    "id": "builtin:2",
    "name": "Noillirk",
    "url": "https://noillirk.io/",
    "cat": "Daily",
    "genre": "Trivia & guessing",
    "desc": "Krillion in reverse: guess the answer most people gave and your balloon climbs.",
    "thumb": "https://noillirk.io/opengraph-image?e8f82b15817be0d5",
    "icon": null
  },
  {
    "id": "builtin:3",
    "name": "Chainle",
    "url": "https://chainle.io/",
    "cat": "Daily",
    "genre": "Word games",
    "desc": "Find the word that links the clue words. Five rounds a day.",
    "thumb": "https://chainle.io/icon-512.png",
    "icon": null
  },
  {
    "id": "builtin:4",
    "name": "Semantle",
    "url": "https://semantle.com/",
    "cat": "Daily",
    "genre": "Word games",
    "desc": "Guess the secret word by meaning, not spelling. Fewer guesses wins.",
    "thumb": "https://semantle.com/assets/cover.png",
    "icon": null
  },
  {
    "id": "builtin:5",
    "name": "Seldom",
    "url": "https://www.playseldom.com/",
    "cat": "Daily",
    "genre": "Trivia & guessing",
    "desc": "Trivia where the rarest correct answer wins. Low scores win.",
    "thumb": "https://www.playseldom.com/og-image.png",
    "icon": null
  },
  {
    "id": "builtin:6",
    "name": "Farflung",
    "url": "https://farflung.game/",
    "cat": "Daily",
    "genre": "Geography & maps",
    "desc": "Pin a country for each of five prompts. Rarer answers travel further.",
    "thumb": "https://farflung.game/share.png",
    "icon": null
  },
  {
    "id": "builtin:7",
    "name": "Topopuzzles",
    "url": "https://topopuzzles.io/",
    "cat": "Daily",
    "genre": "Geography & maps",
    "desc": "Ten puzzles on one contour map. A new map every day.",
    "thumb": "https://topopuzzles.io/img/og-card.r1.jpg",
    "icon": null
  },
  {
    "id": "builtin:8",
    "name": "Size It Up",
    "url": "https://sizeitup.games/",
    "cat": "Daily",
    "genre": "Numbers & prices",
    "desc": "Resize each thing to its true size. Five rounds a day.",
    "thumb": "https://sizeitup.games/og/home.png",
    "icon": null
  },
  {
    "id": "builtin:9",
    "name": "Perceptle",
    "url": "https://perceptle.com/",
    "cat": "Daily",
    "genre": "Senses & perception",
    "desc": "Five tiny tests of perceptual instinct. Two minutes, one score.",
    "thumb": null,
    "icon": null
  },
  {
    "id": "builtin:10",
    "name": "Color Game",
    "url": "https://playdaily.org/color",
    "cat": "Play anytime",
    "genre": "Senses & perception",
    "desc": "See a color, mix it from memory. As often as you like.",
    "thumb": "https://playdaily.org/opengraph-image.png?v=2026-06-11",
    "icon": null
  }
];
function json(body, status, extraHeaders) {
  const h = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
  if (extraHeaders) for (const k in extraHeaders) h[k] = extraHeaders[k];
  return new Response(JSON.stringify(body), { status: status || 200, headers: h });
}
__name(json, "json");
__name2(json, "json");
__name22(json, "json");
__name222(json, "json");
function normalizeUrl(raw) {
  if (typeof raw !== "string") return null;
  let s = raw.trim();
  if (!s) return null;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s)) s = "https://" + s;
  let u;
  try {
    u = new URL(s);
  } catch (e) {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  if (!u.hostname || u.hostname.indexOf(".") === -1) return null;
  return u;
}
__name(normalizeUrl, "normalizeUrl");
__name2(normalizeUrl, "normalizeUrl");
__name22(normalizeUrl, "normalizeUrl");
__name222(normalizeUrl, "normalizeUrl");
function canonKey(u) {
  return (u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "")).toLowerCase();
}
__name(canonKey, "canonKey");
__name2(canonKey, "canonKey");
__name22(canonKey, "canonKey");
__name222(canonKey, "canonKey");
async function readKeys(env) {
  const names = [];
  let cursor;
  do {
    const page = await env.GAMES.list(cursor ? { prefix: "g:", cursor } : { prefix: "g:" });
    for (const k of page.keys) names.push(k.name);
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return names;
}
__name(readKeys, "readKeys");
__name2(readKeys, "readKeys");
__name22(readKeys, "readKeys");
__name222(readKeys, "readKeys");
function sortGames(out) {
  out.sort((a, b) => String(a.added_at || "").localeCompare(String(b.added_at || "")));
  return out;
}
__name(sortGames, "sortGames");
__name2(sortGames, "sortGames");
__name22(sortGames, "sortGames");
__name222(sortGames, "sortGames");
async function readSnapshot(env) {
  try {
    const s = await env.GAMES.get("snapshot", "json");
    return s && Array.isArray(s.games) ? s : null;
  } catch (e) {
    return null;
  }
}
__name(readSnapshot, "readSnapshot");
__name2(readSnapshot, "readSnapshot");
__name22(readSnapshot, "readSnapshot");
__name222(readSnapshot, "readSnapshot");
async function writeSnapshot(env, games) {
  try {
    await env.GAMES.put("snapshot", JSON.stringify({ at: Date.now(), games }));
  } catch (e) {
  }
}
__name(writeSnapshot, "writeSnapshot");
__name2(writeSnapshot, "writeSnapshot");
__name22(writeSnapshot, "writeSnapshot");
__name222(writeSnapshot, "writeSnapshot");
async function rebuildGames(env, snap) {
  const names = await readKeys(env);
  const have = {};
  if (snap) for (const g of snap.games) have[g.id] = g;
  const out = [];
  const missing = [];
  for (const n of names) {
    if (have[n]) out.push(have[n]);
    else missing.push(n);
  }
  const fetched = await Promise.all(missing.slice(0, 44).map(async (n) => {
    try {
      const v = await env.GAMES.get(n, "json");
      if (v && v.name && v.url) {
        v.id = n;
        return v;
      }
    } catch (e) {
    }
    return null;
  }));
  for (const v of fetched) if (v) out.push(v);
  return sortGames(out);
}
__name(rebuildGames, "rebuildGames");
__name2(rebuildGames, "rebuildGames");
__name22(rebuildGames, "rebuildGames");
__name222(rebuildGames, "rebuildGames");
async function readGames(env) {
  const snap = await readSnapshot(env);
  return rebuildGames(env, snap);
}
__name(readGames, "readGames");
__name2(readGames, "readGames");
__name22(readGames, "readGames");
__name222(readGames, "readGames");
async function currentGames(env, ctx) {
  const snap = await readSnapshot(env);
  if (!snap) {
    const games = await rebuildGames(env, null);
    await writeSnapshot(env, games);
    return games;
  }
  if (Date.now() - (snap.at || 0) > 6e4) {
    ctx.waitUntil((async () => {
      const games = await rebuildGames(env, snap);
      await writeSnapshot(env, games);
    })());
  }
  return snap.games;
}
__name(currentGames, "currentGames");
__name2(currentGames, "currentGames");
__name22(currentGames, "currentGames");
__name222(currentGames, "currentGames");
async function readHidden(env) {
  try {
    const v = await env.GAMES.get("hidden", "json");
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
__name(readHidden, "readHidden");
__name2(readHidden, "readHidden");
__name22(readHidden, "readHidden");
__name222(readHidden, "readHidden");
async function sha256hex(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256hex, "sha256hex");
__name2(sha256hex, "sha256hex");
__name22(sha256hex, "sha256hex");
__name222(sha256hex, "sha256hex");
async function ownerToken(env) {
  return sha256hex((env.OWNER_PASSWORD || "") + "|daily-games-club-owner-v1");
}
__name(ownerToken, "ownerToken");
__name2(ownerToken, "ownerToken");
__name22(ownerToken, "ownerToken");
__name222(ownerToken, "ownerToken");
function getCookie(request, name) {
  const c = request.headers.get("cookie") || "";
  const m = c.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  return m ? m[1] : null;
}
__name(getCookie, "getCookie");
__name2(getCookie, "getCookie");
__name22(getCookie, "getCookie");
__name222(getCookie, "getCookie");
async function isOwner(request, env) {
  if (!env.OWNER_PASSWORD) return false;
  const t = await ownerToken(env);
  const got = getCookie(request, "dgc_o") || "";
  return got.length === t.length && got === t;
}
__name(isOwner, "isOwner");
__name2(isOwner, "isOwner");
__name22(isOwner, "isOwner");
__name222(isOwner, "isOwner");
function findMeta(html, keys) {
  for (const key of keys) {
    const pats = [
      new RegExp(`<meta[^>]+(?:property|name)=["']` + key + `["'][^>]*content=["']([^"']+)`, "i"),
      new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']` + key + `["']`, "i")
    ];
    for (const p of pats) {
      const m = html.match(p);
      if (m) return m[1].trim();
    }
  }
  return null;
}
__name(findMeta, "findMeta");
__name2(findMeta, "findMeta");
__name22(findMeta, "findMeta");
__name222(findMeta, "findMeta");
async function enrich(u) {
  const out = { thumb: null, icon: null, desc: null };
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5e3);
    const resp = await fetch(u.toString(), {
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "user-agent": "Mozilla/5.0 (compatible; DailyGamesClub/1.0; +https://daily-games-club.akshayppillai.workers.dev)" }
    });
    clearTimeout(timer);
    if (!resp.ok) return out;
    const ct = resp.headers.get("content-type") || "";
    if (ct.indexOf("text/html") === -1) return out;
    const html = (await resp.text()).slice(0, 4e5);
    const img = findMeta(html, ["og:image", "og:image:url", "twitter:image", "twitter:image:src"]);
    if (img) {
      try {
        out.thumb = new URL(img, resp.url).toString();
      } catch (e) {
      }
    }
    const desc = findMeta(html, ["og:description", "description"]);
    if (desc) out.desc = desc.slice(0, MAX_DESC);
    const iconM = html.match(/<link[^>]+rel=["'](?:apple-touch-icon|apple-touch-icon-precomposed)["'][^>]*href=["']([^"']+)/i) || html.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["'](?:apple-touch-icon|apple-touch-icon-precomposed)["']/i);
    if (iconM) {
      try {
        out.icon = new URL(iconM[1], resp.url).toString();
      } catch (e) {
      }
    }
  } catch (e) {
  }
  return out;
}
__name(enrich, "enrich");
__name2(enrich, "enrich");
__name22(enrich, "enrich");
__name222(enrich, "enrich");
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/games" && request.method === "GET") {
      const [games, hidden] = await Promise.all([currentGames(env, ctx), readHidden(env)]);
      const all = BUILTINS.filter((b) => hidden.indexOf(b.id) === -1).concat(games);
      return json({ games: all, hidden });
    }
    if (url.pathname === "/api/games" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return json({ error: "That did not come through. Try again." }, 400);
      }
      const name = typeof body.name === "string" ? body.name.trim().slice(0, MAX_NAME) : "";
      const u = normalizeUrl(body.url);
      const cat = CATS.indexOf(body.cat) > -1 ? body.cat : "Daily";
      const genre = GENRES.indexOf(body.genre) > -1 ? body.genre : "Trivia & guessing";
      let desc = typeof body.desc === "string" ? body.desc.trim().slice(0, MAX_DESC) : "";
      if (!name) return json({ error: "Give the game a name." }, 400);
      if (!u) return json({ error: "That link does not look right." }, 400);
      const games = await readGames(env);
      const key = canonKey(u);
      const clash = BUILTINS.some((b) => canonKey(new URL(b.url)) === key) || games.some((g) => {
        try {
          return canonKey(new URL(g.url)) === key;
        } catch (e) {
          return false;
        }
      });
      if (clash) return json({ error: "That game is already on the list." }, 409);
      if (games.length + BUILTINS.length >= MAX_GAMES) return json({ error: "The list is full for now." }, 400);
      const info = await enrich(u);
      if (!desc && info.desc) desc = info.desc;
      const id = "g:" + Date.now() + ":" + Array.from(crypto.getRandomValues(new Uint8Array(16))).map((b) => b.toString(16).padStart(2, "0")).join("");
      const record = {
        name,
        url: u.toString(),
        cat,
        genre,
        desc: desc || null,
        thumb: info.thumb,
        icon: info.icon,
        added_at: (/* @__PURE__ */ new Date()).toISOString()
      };
      await env.GAMES.put(id, JSON.stringify(record));
      const game = Object.assign({ id }, record);
      ctx.waitUntil(writeSnapshot(env, sortGames(games.concat([game]))));
      return json({ game }, 201);
    }
    if (url.pathname === "/api/games" && request.method === "DELETE") {
      if (!await isOwner(request, env)) return json({ error: "Owner login required." }, 401);
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return json({ error: "That did not come through. Try again." }, 400);
      }
      const id = typeof body.id === "string" ? body.id : "";
      if (!id) return json({ error: "Missing game id." }, 400);
      if (id.indexOf("builtin:") === 0) {
        const hidden = await readHidden(env);
        if (hidden.indexOf(id) === -1) {
          hidden.push(id);
          await env.GAMES.put("hidden", JSON.stringify(hidden));
        }
        return json({ ok: true });
      }
      if (id.indexOf("g:") !== 0) return json({ error: "Missing game id." }, 400);
      const existing = await env.GAMES.get(id);
      if (existing === null) return json({ error: "That game is not on the list." }, 404);
      await env.GAMES.delete(id);
      const snap2 = await readSnapshot(env);
      if (snap2) await writeSnapshot(env, snap2.games.filter((g) => g.id !== id));
      return json({ ok: true });
    }
    if (url.pathname === "/api/unlock" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return json({ error: "That did not come through. Try again." }, 400);
      }
      const pass = typeof body.password === "string" ? body.password : "";
      if (!env.OWNER_PASSWORD || pass !== env.OWNER_PASSWORD) return json({ error: "Wrong password." }, 401);
      const t = await ownerToken(env);
      return json({ ok: true }, 200, { "set-cookie": "dgc_o=" + t + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000; Secure" });
    }
    if (url.pathname === "/api/logout" && request.method === "POST") {
      return json({ ok: true }, 200, { "set-cookie": "dgc_o=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" });
    }
    if (url.pathname === "/api/session" && request.method === "GET") {
      return json({ owner: await isOwner(request, env) });
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
