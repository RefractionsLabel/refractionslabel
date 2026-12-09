<script lang="ts">
	import { submitForm, type SubscribeStatus } from '$lib/mailerlite';

	let { alignEnd, compact }: { alignEnd?: boolean; compact?: boolean } = $props();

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

<div
	class="flex w-fit max-w-full gap-2 {compact
		? 'min-w-[22rem] flex-row items-center'
		: `min-w-[min(27.25rem,100%)] flex-col ${alignEnd ? 'items-end' : 'items-center'}`} {alignEnd
		? 'self-end'
		: 'mx-auto'}"
>
	<div
		class="ml-form-embedContainer ml-subscribe-form w-full min-w-0 max-w-full {alignEnd
			? 'email-form--align-end'
			: ''}"
	>
		<div class="ml-form-align-center">
			<div class="ml-form-embedWrapper embedForm">
				{#if status === 'done'}
					<p
						class="whitespace-nowrap border-2 border-transparent p-[0.6em] {compact
							? '!py-2 !text-[0.75rem] xl:!text-3xs'
							: 'text-center !py-3 !text-xs xl:!text-sm'}"
						role="status"
					>
						Subscribed to the mailing list.
					</p>
				{:else}
					<div class="ml-form-embedBody ml-form-embedBodyHorizontal row-form">
						<form
							class="ml-block-form"
							action="https://assets.mailerlite.com/jsonp/1484010/forms/152931341720094068/subscribe"
							method="post"
							{onsubmit}
						>
							<div class="ml-form-formContent horozintalForm">
								<div class="ml-form-horizontalRow">
									<div class="ml-input-horizontal mr-2">
										<div style="width: 100%;" class="horizontal-fields">
											<div class="ml-field-group ml-field-email !w-full">
												<input
													type="email"
													class="form-control !w-full placeholder:text-center placeholder:text-white {compact
														? '!py-2 !text-[0.75rem] xl:!text-3xs'
														: '!py-3 !text-xs xl:!text-sm'}"
													name="fields[email]"
													placeholder="Mailing List Email"
													aria-label="Mailing list email"
													autocomplete="email"
													required
												/>
											</div>
										</div>
									</div>

									<div class="ml-button-horizontal primary">
										<button
											type="submit"
											disabled={status === 'sending'}
											class="primary {compact
												? '!py-2 !text-[0.75rem] xl:!text-3xs'
												: '!py-3 !text-xs xl:!text-sm'}"
										>
											Subscribe
										</button>
									</div>
								</div>
							</div>

							<input type="hidden" name="ml-submit" value="1" />

							<div class="ml-mobileButton-horizontal">
								<button type="submit" disabled={status === 'sending'} class="primary">
									Subscribe
								</button>
							</div>
							<input type="hidden" name="anticsrf" value="true" />
						</form>
					</div>
				{/if}
			</div>
		</div>
	</div>
	{#if status === 'error'}
		<p class="!text-[12px] normal-case" role="alert">{errorMessage}</p>
	{/if}
</div>

<style>
	.ml-form-horizontalRow {
		display: flex;
		width: 100%;
	}

	.ml-input-horizontal {
		flex: 1;
		min-width: 0;
	}

	/* Right-align MailerLite row when footer uses alignEnd */
	:global(.email-form--align-end) :global(.ml-form-align-center) {
		display: flex;
		justify-content: flex-end;
		width: 100%;
	}

	/* Safari: flex children lose definite width — restore the chain */
	:global(.email-form--align-end) :global(.ml-form-embedWrapper),
	:global(.email-form--align-end) :global(.ml-form-embedBody),
	:global(.email-form--align-end) :global(.ml-block-form),
	:global(.email-form--align-end) :global(.ml-form-formContent) {
		width: 100%;
	}

	.ml-mobileButton-horizontal {
		display: none;
		border-radius: none;
	}

	@media only screen and (max-width: 300px) {
		.ml-form-embedContainer
			.ml-form-embedWrapper
			.ml-form-embedBody
			.ml-form-formContent.horozintalForm {
			padding: 0 0 10px 0 !important;
		}
		.ml-form-formContent.horozintalForm .ml-button-horizontal {
			display: none !important;
		}
		.ml-mobileButton-horizontal {
			display: inline-block !important;
			margin-bottom: 20px;
			width: 100%;
		}
		.ml-form-formContent.horozintalForm .ml-form-horizontalRow .ml-input-horizontal > div {
			padding-bottom: 0px !important;
		}
	}

	input[type='email'] {
		margin-right: 1rem;
	}

	button {
		border-radius: none;
	}

	@media only screen and (max-width: 300px) {
		.ml-form-formContent.horozintalForm .ml-form-horizontalRow .horizontal-fields {
			margin-bottom: 10px !important;
			width: 100% !important;
		}
	}
</style>
