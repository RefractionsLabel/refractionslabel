<script lang="ts">
	import { page } from '$app/state';
	import Footer from '$lib/components/Footer.svelte';
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';
	import Navbar from '$lib/components/Navbar.svelte';

	const notFound = $derived(page.status === 404);
</script>

<div class="flex min-h-screen flex-col">
	<Navbar />
	<div class="flex w-full flex-1 flex-col items-center px-8">
		<div class="main-content w-full">
			<HighlightedHeader headerText={notFound ? '404' : 'ERROR'} />
			<p class="!text-sm text-center">
				{notFound ? 'This page does not exist.' : 'Something went wrong. Please try again.'}
			</p>
			<a
				href="/"
				class="mt-10 border-2 border-white px-6 py-3 !text-xs text-white no-underline transition-colors duration-400 hover:bg-white hover:text-primary xl:!text-sm"
				>Back to home</a
			>
		</div>
	</div>
	<Footer />
</div>
