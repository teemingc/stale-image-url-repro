<script>
	import { asset, resolve } from '$app/paths';

	let { children } = $props();

	// A readout written with plain DOM calls, so that it doesn't make Svelte update anything
	$effect(() => {
		const out = /** @type {HTMLElement} */ (document.getElementById('readout'));
		const source = /** @type {HTMLSourceElement} */ (document.querySelector('source'));
		const img = /** @type {HTMLImageElement} */ (document.querySelector('picture img'));

		const interval = setInterval(() => {
			out.textContent = [
				`page URL                 ${location.pathname}`,
				`asset('wide.svg')        ${asset('wide.svg')}   (what the client would render)`,
				`<source srcset> in DOM   ${source.getAttribute('srcset')}   (what the server rendered)`,
				`<img src> in DOM         ${img.getAttribute('src')}`,
				`image the browser shows  ${img.currentSrc.replace(location.origin, '')}`
			].join('\n');
		}, 200);

		return () => clearInterval(interval);
	});
</script>

<nav>
	<a href={resolve('/')}>home</a>
	<a href={resolve('/a/b')}>/a/b</a>
</nav>

<!-- in the layout, so it stays in the DOM across navigations -->
<picture>
	<source media="(min-width: 800px)" srcset={asset('wide.svg')} />
	<img src={asset('narrow.svg')} alt="the layout image is broken" />
</picture>

<pre id="readout"></pre>

{@render children()}

<p class="spacer">scroll down for the lazy image (Chrome only)</p>
<img loading="lazy" src={asset('lazy.svg')} alt="the lazy image is broken" />

<style>
	nav {
		display: flex;
		gap: 1rem;
	}

	.spacer {
		margin-top: 6000px;
	}
</style>
