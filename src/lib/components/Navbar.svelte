<script lang="ts">
	let atTop = $state(true);
	let menuOpen = $state(false);

	const isScrollAtTop = () => {
		atTop = window.scrollY < 10;
	};

	const toggleMenu = () => {
		menuOpen = !menuOpen;
	};

	const closeMenu = () => {
		menuOpen = false;
	};

	let navlinks = [
		{ title: 'RELEASES', link: '/releases' },
		{ title: 'RADIO', link: '/radio' },
		{ title: 'EVENTS', link: '/events' },
		{ title: 'INSIGHTS', link: '/insights' },
		{ title: 'STORE', link: '/store' },
		{ title: 'CONTACT', link: '/contact' }
	];
</script>

<svelte:window onscroll={isScrollAtTop} />

<header
	class={`fixed inset-x-0 top-0 z-[99] flex w-full items-center justify-between bg-primary/80 transition-all px-[2%] duration-400 ${atTop ? 'py-10' : 'py-4'} ${menuOpen ? 'bg-primary/95' : ''}`}
>
	<a href="/" aria-label="Home" class="ml-[2%]"
		><div
			class={'logo h-[30px] ' + (!atTop && !menuOpen ? 'minimised w-[30px]' : 'w-[160px]')}
		></div></a
	>

	<button
		class="z-50 cursor-pointer !bg-transparent hover:!bg-transparent mr-[2%] md:!hidden"
		aria-label="Toggle menu"
		aria-expanded={menuOpen}
		onclick={toggleMenu}
	>
		<span
			class="block h-0.5 w-7 bg-white transition-all duration-300 ease-in-out my-[3px]
				{menuOpen ? 'translate-y-2 rotate-45' : ''}
			"
		></span>
		<span
			class="block h-0.5 w-7 bg-white transition-all duration-300 ease-in-out my-[3px]
				{menuOpen ? 'opacity-0' : ''}
			"
		></span>
		<span
			class="block h-0.5 w-7 bg-white transition-all duration-300 ease-in-out my-[3px]
				{menuOpen ? '-translate-y-2 -rotate-45' : ''}
			"
		></span>
	</button>

	<nav
		class="
			absolute left-0 right-0 top-full bg-primary/95 flex text-center flex-col overflow-hidden
			transition-all duration-400 ease-in-out md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0
			{menuOpen ? ' opacity-100' : 'invisible max-h-0 opacity-0'}
			md:visible md:max-h-none md:opacity-100
		"
	>
		<div class="flex flex-col px-[2%] gap-4 py-6 pb-12 md:flex-row md:p-0 xl:gap-18">
			{#each navlinks as link (link.link)}
				<a
					href={link.link}
					target={link.link.startsWith('http') ? '_blank' : undefined}
					rel={link.link.startsWith('http') ? 'noopener noreferrer' : undefined}
					class:text-xs={!menuOpen}
					class="no-underline [font-variation-settings:'wght'_400,'wdth'_100] text-sm xl:text-ml p-4 hover:bg-white duration-400 text-white hover:text-gray-800 transition-colors"
					onclick={closeMenu}
				>
					{link.title}
				</a>
			{/each}
		</div>
	</nav>
</header>

<style>
	button {
		height: 30px;
		padding: 0 0.5rem;
		border: none;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.logo {
		background-image: url(/Logos/RefractionsLogoWhite.svg);
		background-repeat: no-repeat;
		transition: none;
	}

	.logo.minimised {
		background-image: url(/Logos/RefractionsLogomarkWhite.svg);
	}
</style>
