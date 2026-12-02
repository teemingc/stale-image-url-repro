# Layout image breaks after client-side navigation

svelte 5.59.2, @sveltejs/kit 3.4.1, default config.

```bash
pnpm install
pnpm build
pnpm preview
```

## Automated

```bash
pnpm exec playwright install chromium firefox webkit
pnpm test
```

The test fails in Chromium, Firefox and WebKit: the browser requests `/a/wide.svg`.

## Steps (any browser)

1. Make the browser window narrower than 800px and open http://localhost:4321/.
   The orange `narrow.svg` shows. The readout says the DOM holds `./wide.svg` while
   the client's `asset('wide.svg')` is `/wide.svg`.
2. Click `/a/b`. Nothing looks wrong yet.
3. Widen the window past 800px.
   The image breaks: the browser requests `/a/wide.svg` (404 in the Network tab).
4. Reload. The blue `wide.svg` shows, because the server now renders `../wide.svg`.

## Second way (Chrome only)

1. Open http://localhost:4321/ and click `/a/b`.
2. Scroll to the bottom. The lazy image is broken: Chrome requests `/a/lazy.svg`.

## Control

Do the same steps without clicking `/a/b` (stay on `/`): both images load.
