<script lang="ts">
	import { submitForm, type SubscribeStatus } from '$lib/mailerlite';

	let status = $state<SubscribeStatus>('idle');
	let errorMessage = $state('');

	const onsubmit = async (e: SubmitEvent) => {
		e.preventDefault();
		status = 'sending';
		const result = await submitForm(e.currentTarget as HTMLFormElement);
		if (result.ok) {
			status = 'done';
		} else {
			status = 'error';
			errorMessage = result.message;
		}
	};
</script>

{#if status === 'done'}
	<p
		class="border-2 border-primary py-3 text-center !text-xs text-primary xl:!text-sm"
		role="status"
	>
		Subscribed to the mailing list.
	</p>
{:else}
	<form
		class="flex w-full flex-col gap-2"
		action="https://assets.mailerlite.com/jsonp/1484010/forms/152931341720094068/subscribe"
		method="post"
		{onsubmit}
	>
		<input
			type="email"
			class="!w-full !border-primary !py-3 text-center !text-xs !text-primary placeholder:text-primary/60 xl:!text-sm"
			name="fields[email]"
			placeholder="Email address"
			aria-label="Mailing list email"
			autocomplete="email"
			required
		/>
		<input type="hidden" name="ml-submit" value="1" />
		<input type="hidden" name="anticsrf" value="true" />
		<button
			type="submit"
			disabled={status === 'sending'}
			class="!w-full !border-primary !py-3 !text-xs !text-primary xl:!text-sm hover:!bg-primary hover:!text-white"
		>
			Subscribe
		</button>
		{#if status === 'error'}
			<p class="!text-[12px] normal-case text-primary" role="alert">{errorMessage}</p>
		{/if}
	</form>
{/if}

<style>
	input,
	button {
		border-radius: 0;
	}
</style>
