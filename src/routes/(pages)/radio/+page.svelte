<script lang="ts">
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { slugOf } from '$lib/content';

	type RadioAttributes = {
		title: string;
		date: string;
		series: string;
		description: string;
		episode_art: string;
		listen_link: string;
		embed_snippet: string;
	};

	type RadioEpisode = {
		slug: string;
		attributes: RadioAttributes;
		markdown: string;
	};

	type RadioModule = {
		attributes: RadioAttributes;
		markdown: string;
	};

	const radioImport = import.meta.glob<RadioModule>('$lib/_content/radio/*.md', { eager: true });
	const episodes: Array<RadioEpisode> = Object.entries(radioImport)
		.map(([path, mod]: [string, RadioModule]) => {
			const slug = slugOf(path);
			const { attributes, markdown } = mod;
			return { slug, attributes, markdown } as RadioEpisode;
		})
		.sort((a, b) => new Date(b.attributes.date).getTime() - new Date(a.attributes.date).getTime());
</script>

<div class="main-content w-full !px-2 !py-10 sm:!px-4 lg:!px-20">
	<HighlightedHeader headerText="RADIO"></HighlightedHeader>
	<div class="flex w-full flex-wrap justify-center gap-12 px-16 md:gap-4 md:px-0 lg:gap-8">
		{#each episodes as file (file.slug)}
			<ListingCard
				href="/radio/{file.slug}"
				image={file.attributes.episode_art}
				alt="Artwork for {file.attributes.title}"
				title={file.attributes.title}
			>
				<p class="!text-primary text-sm! leading-tight">{file.attributes.series}</p>
			</ListingCard>
		{/each}
	</div>
</div>
