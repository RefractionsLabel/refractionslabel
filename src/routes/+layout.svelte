<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import type { PageMeta } from '$lib/content';

	const SITE = 'https://refractionslabel.com';
	const DEFAULT_DESCRIPTION = 'London-based record label & culture brand.';
	const DEFAULT_IMAGE = '/WebBackgrounds/RefractionsBackground.jpg';

	let { children } = $props();

	/** Same hero bg as /releases (no dedicated Events/Store/Radio/policy-page assets). */
	const backgroundKeyBySegment: Record<string, string> = {
		events: 'Releases',
		store: 'Releases',
		radio: 'Releases',
		returns: 'Releases',
		shipping: 'Releases',
		privacy: 'Releases'
	};

	/** Tab titles that differ from the capitalised URL segment. */
	const titleBySegment: Record<string, string> = {
		returns: 'Returns & Cancellations',
		privacy: 'Privacy Notice'
	};

	const meta = $derived((page.data.meta ?? {}) as PageMeta);

	const pageTitle = $derived.by(() => {
		if (page.error) return page.status === 404 ? 'Page not found' : 'Error';
		if (meta.title) return meta.title;
		const path = page.url.pathname.split('/')[1] || 'Refractions';
		if (titleBySegment[path]) return titleBySegment[path];
		return path.charAt(0).toUpperCase() + path.slice(1);
	});
	const description = $derived(meta.description || DEFAULT_DESCRIPTION);
	const url = $derived(SITE + (meta.canonical ?? page.url.pathname));
	const indexable = $derived(!page.error && !meta.noindex);
	const image = $derived(new URL(meta.image || DEFAULT_IMAGE, SITE).href);

	const bgURL = $derived.by(() => {
		const segment = page.error ? 'releases' : page.url.pathname.split('/')[1] || 'Refractions';
		const bgKey =
			backgroundKeyBySegment[segment.toLowerCase()] ??
			segment.charAt(0).toUpperCase() + segment.slice(1);
		return `url(/WebBackgrounds/${bgKey}Background.jpg)`;
	});

	afterNavigate(() => {
		window.scrollTo(0, 0);
	});
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={description} />
	{#if indexable}
		<link rel="canonical" href={url} />
	{:else}
		<meta name="robots" content="noindex" />
	{/if}
	<meta property="og:site_name" content="Refractions" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={description} />
	{#if indexable}
		<meta property="og:url" content={url} />
	{/if}
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div
	class="overflow-hidden sm:overflow-visible sm:bg-top fixed top-0 left-0 m-0 h-full w-full bg-[#031704] p-0 z-[-1] bg-cover bg-no-repeat"
	style:background-image={bgURL}
></div>

<div class="min-h-screen">
	{@render children()}
</div>
