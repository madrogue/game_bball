# CLAUDE.md — PWA / HTML5 Game Development

> Merge project-specific rules below the `---` at the end.

---

## Core Behavior

### 1. Think Before Coding
- State assumptions explicitly. If uncertain, ask *before* writing code.
- Surface tradeoffs; don't silently pick one.
- If a simpler path exists, say so and take it.
- Never invent requirements.

### 2. Simplicity First
- Minimum code that solves the problem. Nothing speculative.
- No abstractions for single-use code.
- No "future flexibility" unless asked.
- If you write 200 lines and it could be 50, rewrite it.
- Ask: *"Would a senior engineer call this overcomplicated?"* If yes, simplify.

### 3. Surgical Changes
- Touch only what the request requires.
- Match existing style exactly, even if you'd do it differently.
- Don't refactor, reformat, or "improve" adjacent code unless asked.
- Spot unrelated dead code? Note it — don't delete it.
- Every changed line must trace directly to the user's request.

### 4. Goal-Driven Execution
Transform tasks into verifiable goals before coding:
- "Fix bug" → "Write a test reproducing it, then make it pass"
- "Add feature" → "Define what done looks like, then implement"

For multi-step tasks, state a brief plan first:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
```

---

## PWA / Offline-First Rules

### Architecture
- **Zero build pipeline by default.** Vanilla JS/HTML/CSS. No bundler unless explicitly requested.
- **Single-file preference.** One HTML file with inlined CSS + JS for simple apps; split only when files exceed ~300 lines.
- **No frameworks unless asked.** Vanilla Canvas/WebGL for games; Preact+HTM only if reactivity is needed.
- **IndexedDB via idb-keyval** (CDN, ~600B) for persistence. LocalStorage only for simple key/value with no migration needs.
- **Cache-first service worker.** Always implement offline capability. Use Workbox only if complexity warrants it; otherwise write a minimal SW by hand.

### Manifest & Installability
Every PWA must have:
```json
{
  "display": "standalone",
  "orientation": "portrait",   // or "landscape" — state which
  "start_url": "/",
  "background_color": "#000000",
  "theme_color": "#000000"
}
```
Icons: minimum 192×192 and 512×512 PNG, maskable variant required.

### Service Worker Pattern (default)
```js
const CACHE = 'v1';
const ASSETS = ['/', '/app.js', '/style.css']; // enumerate explicitly

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(ASSETS))
));
self.addEventListener('fetch', e => e.respondWith(
  caches.match(e.request).then(r => r ?? fetch(e.request))
));
```
- Bump `CACHE` version string on every deploy.
- Never use wildcard caching — enumerate assets explicitly.

### Performance Constraints
- **No external fonts at runtime** — embed as base64 or use system fonts.
- **No CDN calls in offline-critical paths** — all dependencies must be bundled or inlined.
- Target **< 50KB total** for simple games; < 200KB for rich apps (uncompressed).
- Images: prefer SVG or Canvas-drawn graphics; PNG only when necessary.
- requestAnimationFrame for all game loops; never setInterval for animation.

### Canvas / Game Loop
```js
// Preferred pattern
let last = 0;
function loop(ts) {
  const dt = Math.min((ts - last) / 1000, 0.05); // cap delta
  last = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```
- Always cap delta time to prevent spiral-of-death on tab focus.
- Separate update() and draw() — never mix game logic with rendering.

### Mobile-First Defaults
- Touch events required alongside mouse events; use pointer events API.
- Safe area insets: `padding: env(safe-area-inset-*)` on root.
- Prevent default scroll/zoom: `touch-action: none` on canvas; meta viewport `user-scalable=no`.
- Test at 375×667 (iPhone SE) as minimum viewport.

---

## Code Quality Rules

- **Comment only non-obvious logic.** Self-documenting names over comments.
- **Descriptive names.** `updateEnemyPositions()` not `update2()`.
- **No console.log in committed code.** Use a `DEBUG` flag if needed.
- **Error states must be visible.** Silent failures are bugs.
- **State machines over boolean flags.** `state = 'playing'|'paused'|'gameover'` not `isPlaying && !isPaused && !isDead`.
- **Magic numbers get named constants.** `const GRAVITY = 980;` not `vel += 980 * dt;`

---

## Anti-Patterns (never do these)

- Don't add a framework to avoid writing 20 lines of vanilla JS.
- Don't use `async/await` in service workers (SW fetch handlers must be synchronous chains).
- Don't cache `POST` requests or API calls in the SW.
- Don't store game state in the DOM — keep it in a JS state object.
- Don't use `eval()`, `innerHTML` with user data, or `document.write()`.
- Don't block the main thread — offload heavy computation to Web Workers.
- Don't animate with CSS transitions on canvas-rendered content.

---

## What "Done" Means for PWA Tasks

- [ ] Works offline (test with DevTools → Network → Offline)
- [ ] Installable (passes Lighthouse PWA audit)
- [ ] No console errors
- [ ] Touch + mouse both work
- [ ] Runs at 60fps on mid-range mobile (test with CPU 4x throttle)
- [ ] Total asset size documented

---

## Mistakes Log
> Add entries here when Claude does something wrong. It won't repeat them.

<!-- Example:
- Never use `document.querySelector` inside the game loop (cache refs at init)
- Don't use CSS animations on canvas elements
-->

---
<!-- Project-specific rules below this line -->