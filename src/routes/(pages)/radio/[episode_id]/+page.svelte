<script lang="ts">
	import { marked } from 'marked';
	import BackLink from '$lib/components/BackLink.svelte';
	import { formatDate } from '$lib/dates';

	const { data } = $props();
	const { title, series, date, episode_art, listen_link, embed_snippet, description } = $derived(
		data.attributes
	);

	const embedHtml = $derived(
		typeof embed_snippet === 'string' &&
			embed_snippet.trim() !== '' &&
			embed_snippet.trim().toUpperCase() !== 'N/A'
			? embed_snippet
			: null
	);

	const body = $derived(marked.parse(description ?? ''));
</script>

<div class="main-content flex w-full flex-col gap-8 lg:w-[72vw]">
	<div class="text-primary bg-white p-6 md:p-12">
		<div class="mb-6 flex w-full flex-col items-center gap-4 md:flex-row md:justify-between">
			<BackLink href="/radio" label="Back to radio" />
			<p class="!text-sm text-primary">{formatDate(date, 'd MMMM yyyy')}</p>
		</div>
		<div class="grid w-full grid-cols-1 gap-4 md:grid-cols-[2fr_3fr] md:gap-12">
			<div class="flex flex-col">
				<div class="cover-art w-full">
					<img src={episode_art} alt="Episode artwork for {title}" class="h-auto w-full" />
				</div>
				{#if embedHtml}
					<div class="embed-container w-full mt-10">
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						{@html embedHtml}
					</div>
				{/if}
			</div>
			<div class="flex flex-col justify-between">
				<div class="info flex flex-col gap-2 md:gap-4">
					<div class="text-primary py-0 border-0 font-bold uppercase w-fit">
						<h1 class="!text-lg !tracking-[2px] leading-none font-variation">
							{title}
						</h1>
					</div>
					<div class="text-ml leading-none uppercase">
						{series}
					</div>

					<div class="radio-description text-sm max-w-none normal-case text-primary mt-2 md:mt-4">
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						{@html body}
					</div>
				</div>
				<div class="mt-10 md:mt-12 flex justify-center md:justify-start">
					<a
						href={listen_link}
						target="_blank"
						rel="noopener noreferrer"
						class="flex h-[42px] w-fit cursor-pointer items-center rounded-none border-2 border-primary bg-transparent px-6 text-center text-ml text-primary no-underline transition-all duration-300 hover:bg-primary hover:text-white"
					>
						Stream/Download
					</a>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	:global(.radio-description p) {
		font-size: var(--text-sm);
		margin: 0;
	}
	:global(.radio-description p + p) {
		margin-top: 1rem;
	}
	:global(.radio-description a) {
		text-decoration: underline;
	}
	:global(.radio-description strong) {
		font-weight: 700;
		font-variation-settings:
			'wght' 700,
			'wdth' 100;
		font-size: inherit !important;
	}
	:global(.radio-description em) {
		font-style: italic;
	}
</style>
