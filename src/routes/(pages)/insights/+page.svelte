<script lang="ts">
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';
	import { slugOf } from '$lib/content';
	import { formatDate } from '$lib/dates';

	type InsightAttributes = {
		title: string;
		date: string;
		author: string;
		description: string;
	};

	type Insight = {
		slug: string;
		attributes: InsightAttributes;
		markdown: string;
	};

	type InsightModule = {
		attributes: InsightAttributes;
		markdown: string;
	};

	const insightsImport = import.meta.glob<InsightModule>('$lib/_content/insights/*.md', {
		eager: true
	});
	const insightsFiles: Array<Insight> = Object.entries(insightsImport)
		.map(([path, mod]: [string, InsightModule]) => {
			const slug = slugOf(path);
			const { attributes, markdown } = mod;
			return { slug, attributes, markdown } as Insight;
		})
		.sort((a, b) => new Date(b.attributes.date).getTime() - new Date(a.attributes.date).getTime());
</script>

<div class="main-content w-full px-4 lg:!px-32 lg:py-10">
	<HighlightedHeader headerText="INSIGHTS"></HighlightedHeader>

	<div class="flex w-full flex-wrap items-center justify-between gap-6 lg:items-stretch lg:gap-8">
		{#each insightsFiles as file (file.slug)}
			<a
				href="/insights/{file.slug}"
				class="relative flex !w-full border-2 border-white text-center no-underline transition-[translate,box-shadow] duration-300 ease-out hover:shadow-[0_14px_32px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:hover:-translate-y-1 sm:text-[1.5em] !max-h-[320px] md:!max-h-[360px] !p-4 justify-center gap-4 md:gap-8 !bg-white !text-black
               shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-[80%] [font-variation-settings:'wght'_700,'wdth'_50] lg:!p-12"
			>
				<div class="flex w-full flex-col justify-start overflow-hidden md:p-4 lg:p-0">
					<h3 class="text-left flex-wrap no-wrap !text-black leading-[0.85] !text-md xl:!text-lg">
						{file.attributes.title}
					</h3>

					<div class="flex gap-4 items-center justify-between md:gap-0">
						<p class="author !text-2xs md:!text-sm xl:!text-ml">
							{file.attributes.author}
						</p>
						<p class="date !text-2xs md:!text-sm xl:!text-ml">
							{formatDate(file.attributes.date, 'd MMM yyyy')}
						</p>
					</div>

					<p class="mt-6 text-left !text-2xs md:!text-sm normal-case !text-black">
						{(file.attributes.description ?? '').length > 240
							? file.attributes.description.slice(0, 240) + '...'
							: (file.attributes.description ?? '')}
					</p>
				</div>
			</a>
		{/each}
	</div>
</div>
