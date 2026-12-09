<script lang="ts">
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { slugOf } from '$lib/content';
	import { formatDate } from '$lib/dates';

	type EventAttributes = {
		title: string;
		date: string;
		venue: string;
		location: string;
		start_time: string;
		end_time: string;
		description: string;
		event_art: string;
		ticket_link: string;
	};

	type LabelEvent = {
		slug: string;
		attributes: EventAttributes;
		markdown: string;
	};

	type EventModule = {
		attributes: EventAttributes;
		markdown: string;
	};

	const eventsImport = import.meta.glob<EventModule>('$lib/_content/events/*.md', { eager: true });
	const events: Array<LabelEvent> = Object.entries(eventsImport)
		.map(([path, mod]: [string, EventModule]) => {
			const slug = slugOf(path);
			const { attributes, markdown } = mod;
			return { slug, attributes, markdown } as LabelEvent;
		})
		.sort((a, b) => new Date(b.attributes.date).getTime() - new Date(a.attributes.date).getTime());
</script>

<div class="main-content w-full !px-2 !py-10 sm:!px-4 lg:!px-20">
	<HighlightedHeader headerText="EVENTS"></HighlightedHeader>
	<div class="flex w-full flex-wrap justify-center gap-12 px-16 md:gap-4 md:px-0 lg:gap-8">
		{#each events as file (file.slug)}
			<ListingCard
				href="/events/{file.slug}"
				image={file.attributes.event_art}
				alt="Artwork for {file.attributes.title}"
				title={file.attributes.title}
				aspect="aspect-[4/5]"
			>
				<p class="!text-primary text-sm! leading-tight">
					{file.attributes.venue} · {formatDate(file.attributes.date, 'd MMM yyyy')}
				</p>
			</ListingCard>
		{/each}
	</div>
</div>
