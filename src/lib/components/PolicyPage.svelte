<script lang="ts">
	import type { Snippet } from 'svelte';

	// Shared shell for the returns, shipping and privacy pages: the highlighted
	// heading and the white panel the policy text sits in.
	let { heading, children }: { heading: string[]; children: Snippet } = $props();
</script>

<div class="main-content w-full px-4 lg:!px-32 lg:py-10">
	<!-- Same look as HighlightedHeader, scaled down on smaller screens so
	     the longest word fits across a phone. -->
	<div
		class="bg-white my-10 text-primary py-0 px-6 border-0 font-bold uppercase mix-blend-lighten w-fit max-w-full"
	>
		<h1
			class="!text-l sm:!text-xl lg:!text-xxl !tracking-[2px] sm:!tracking-[4px] font-variation leading-[0.9] py-3"
		>
			{#each heading as line, i (i)}{#if i > 0}<br />{/if}{line}{/each}
		</h1>
	</div>

	<section class="policy w-full bg-white p-6 text-primary normal-case md:p-10 xl:p-16">
		{@render children()}
	</section>
</div>

<style>
	/* The global p rule is text-md and h2 is text-l; pin these pages to the
	   release-page body size so the policy reads as running text. */
	.policy :global(p),
	.policy :global(address),
	.policy :global(ul),
	.policy :global(table) {
		font-size: var(--text-sm);
		line-height: 1.5;
		font-style: normal;
		margin: 0 0 1rem;
		max-width: 48rem;
	}

	.policy :global(h2) {
		font-family: 'podium-sharp-variable', sans-serif;
		font-variation-settings:
			'wght' 700,
			'wdth' 50;
		font-size: var(--text-ml);
		line-height: 1;
		letter-spacing: 0.03125em;
		text-transform: uppercase;
		margin: 2.5rem 0 1rem;
		scroll-margin-top: 10rem;
	}

	.policy :global(h2:first-child) {
		margin-top: 0;
	}

	.policy :global(h3) {
		font-size: var(--text-sm);
		font-weight: 700;
		margin: 1.5rem 0 0.5rem;
	}

	.policy :global(a) {
		text-decoration: underline;
	}

	.policy :global(ul) {
		list-style: disc;
		padding-left: 1.25rem !important;
	}

	.policy :global(li) {
		list-style-position: outside;
		margin-bottom: 0.25rem;
	}

	.policy :global(address) {
		padding-left: 1rem;
		border-left: 2px solid currentColor;
	}

	.policy :global(table) {
		width: 100%;
		border-collapse: collapse;
	}

	.policy :global(th),
	.policy :global(td) {
		text-align: left;
		vertical-align: top;
		padding: 0.5rem 1rem 0.5rem 0;
		border-bottom: 1px solid rgb(3 24 3 / 0.2);
	}

	.policy :global(td:last-child),
	.policy :global(th:last-child) {
		text-align: right;
		white-space: nowrap;
		padding-right: 0;
	}

	.policy :global(.small) {
		font-size: var(--text-xs);
		color: rgb(3 24 3 / 0.7);
	}

	.policy :global(.company) {
		font-size: var(--text-xs);
		color: rgb(3 24 3 / 0.7);
		margin: 2.5rem 0 0;
	}
</style>
