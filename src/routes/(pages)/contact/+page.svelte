<script lang="ts">
	import EmailFormBlack from '$lib/components/EmailFormBlack.svelte';
	import HighlightedHeader from '$lib/components/HighlightedHeader.svelte';

	const emails = [
		{ label: 'General enquiries', address: 'hello@refractionslabel.com' },
		{ label: 'Demo submissions', address: 'demo@refractionslabel.com' }
	];

	const buttonClass =
		'block w-full box-border border-2 border-primary bg-primary py-3 text-center !text-xs text-white no-underline transition-all duration-400 xl:!text-sm hover:bg-transparent hover:text-primary';
</script>

<div class="main-content w-full px-4 lg:!px-32 lg:py-10">
	<HighlightedHeader headerText="CONTACT" />

	<section
		class="grid w-full grid-cols-1 gap-12 bg-white p-6 text-primary md:grid-cols-2 md:gap-16 md:p-10 xl:p-16"
	>
		<div class="flex flex-col gap-6">
			<h2 class="contact-heading">Get in touch</h2>
			{#each emails as email (email.address)}
				<div class="flex flex-col gap-2">
					<p class="contact-label">{email.label}</p>
					<a href="mailto:{email.address}" class="{buttonClass} !normal-case">{email.address}</a>
				</div>
			{/each}
			<h2 class="contact-heading !mt-6">Socials</h2>
			<a
				href="https://ref.ract.fm/links/"
				target="_blank"
				rel="noopener noreferrer"
				class={buttonClass}>All links</a
			>
		</div>

		<div class="flex flex-col gap-6">
			<h2 class="contact-heading">Address</h2>
			<address class="contact-address">
				Refractions Label Ltd<br />
				Collective Auction Rooms<br />
				5-7 Buck Street<br />
				London NW1 8NJ<br />
				United Kingdom
			</address>
			<h2 class="contact-heading !mt-6">Mailing list</h2>
			<EmailFormBlack />
		</div>
	</section>
</div>

<style>
	.contact-heading {
		font-family: 'podium-sharp-variable', sans-serif;
		font-variation-settings:
			'wght' 700,
			'wdth' 50;
		font-size: var(--text-l);
		line-height: 1;
		letter-spacing: 0.03125em;
	}

	.contact-label {
		font-size: var(--text-xs);
		opacity: 0.6;
	}

	.contact-address {
		font-size: var(--text-xs);
		font-style: normal;
		line-height: 1.6;
	}

	@media (min-width: 768px) {
		.contact-label {
			font-size: var(--text-sm);
		}
		.contact-address {
			font-size: var(--text-sm);
		}
	}
</style>
