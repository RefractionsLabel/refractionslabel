<script lang="ts">
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { getStoreItems } from '$lib/store';

	const items = getStoreItems();
</script>

<div class="main-content w-full !px-2 !py-10 sm:!px-4 lg:!px-20">
	<HighlightedHeader headerText="STORE"></HighlightedHeader>
	{#if items.length}
		<!-- Same card grid as /releases, with the price under the artist line. -->
		<div class="flex w-full flex-wrap justify-center gap-12 px-16 md:gap-4 md:px-0 lg:gap-8">
			{#each items as item (item.slug)}
				<ListingCard
					href="/store/{item.slug}"
					image={item.attributes.cover_art}
					alt={item.attributes.image_alt ?? `Cover art for ${item.attributes.title}`}
					title={item.attributes.title}
				>
					{#if item.attributes.artist}
						<p class="!text-primary text-sm! leading-tight uppercase">{item.attributes.artist}</p>
					{/if}
					{#if String(item.attributes.price ?? '').trim()}
						<p class="!text-primary text-sm! leading-tight">{item.attributes.price}</p>
					{/if}
				</ListingCard>
			{/each}
		</div>
	{:else}
		<div class="bg-white my-10 text-primary py-[1em] px-6 font-bold uppercase w-fit">
			<p class="leading-none text-center !text-md md:!text-l !tracking-[2px] font-variation">
				COMING SOON
			</p>
		</div>
	{/if}
</div>
