<script lang="ts">
	const { href, label }: { href: string; label: string } = $props();
</script>

<a
	{href}
	class="flex w-fit items-center justify-start rounded-none border-2 !border-primary !bg-primary p-[0.6em] !text-xs text-white no-underline transition-all duration-400 md:!text-sm hover:!bg-white hover:text-primary"
	>← {label}</a
>
