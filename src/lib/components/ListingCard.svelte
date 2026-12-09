<script lang="ts">
	import type { Snippet } from 'svelte';

	const {
		href,
		image,
		alt,
		title,
		aspect = 'aspect-square',
		children
	}: {
		href: string;
		image: string;
		alt: string;
		title: string;
		aspect?: string;
		children?: Snippet;
	} = $props();
</script>

<a
	{href}
	class="flex w-full flex-col bg-white md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4rem)/3)] p-4 pb-0 text-center text-primary no-underline shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-[translate,box-shadow] duration-300 ease-out hover:shadow-[0_14px_32px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:hover:-translate-y-1 lg:p-6 lg:pb-0 font-variation"
>
	<img class="block w-full {aspect} object-cover" src={image} {alt} />
	<div class="flex flex-1 flex-col items-center justify-center gap-2 py-6 lg:py-8">
		<h2 class="leading-none text-primary text-l!">{title}</h2>
		{@render children?.()}
	</div>
</a>
