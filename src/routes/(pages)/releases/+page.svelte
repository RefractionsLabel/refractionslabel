<script lang="ts">
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { slugOf } from '$lib/content';

	type ReleaseAttributes = {
		title: string;
		date: string;
		artist: string;
		description: string;
		cover_art: string;
		buy_link: string;
		embed_snippet: string;
	};

	type Release = {
		slug: string;
		attributes: ReleaseAttributes;
		markdown: string;
	};

	type ReleaseModule = {
		attributes: ReleaseAttributes;
		markdown: string;
	};

	const releasesImport = import.meta.glob<ReleaseModule>('$lib/_content/releases/*.md', {
		eager: true
	});
	const releases: Array<Release> = Object.entries(releasesImport)
		.map(([path, mod]: [string, ReleaseModule]) => {
			const slug = slugOf(path);
			const { attributes, markdown } = mod;
			return { slug, attributes, markdown } as Release;
		})
		.sort((a, b) => new Date(b.attributes.date).getTime() - new Date(a.attributes.date).getTime());
</script>

<div class="main-content w-full !px-2 !py-10 sm:!px-4 lg:!px-20">
	<HighlightedHeader headerText="RELEASES"></HighlightedHeader>
	<div class="flex w-full flex-wrap justify-center gap-12 px-16 md:gap-4 md:px-0 lg:gap-8">
		{#each releases as file (file.slug)}
			<ListingCard
				href="/releases/{file.slug}"
				image={file.attributes.cover_art}
				alt="Cover art for {file.attributes.title}"
				title={file.attributes.title}
			>
				<p class="!text-primary text-sm! leading-tight uppercase">{file.attributes.artist}</p>
			</ListingCard>
		{/each}
	</div>
</div>
