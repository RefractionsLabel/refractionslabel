<script lang="ts">
	import PolicyPage from '$lib/components/PolicyPage.svelte';

	// Keep this page in step with the packing slip. If one changes, change the other.
	const ordersEmail = 'orders@refractionslabel.com';

	const formFields = [
		'Goods',
		'Ordered on / received on',
		'Order number',
		'Name of consumer(s)',
		'Address of consumer(s)',
		'Signature of consumer(s)',
		'Date'
	];
</script>

<svelte:head>
	<meta
		name="description"
		content="Cancellations, returns and refunds for orders from Refractions Label Ltd."
	/>
</svelte:head>

<PolicyPage heading={['Returns &', 'Cancellations']}>
	<h2>Cancellations</h2>
	<p>
		Orders may be cancelled before dispatch by emailing
		<a href="mailto:{ordersEmail}">{ordersEmail}</a> with the order number. The full amount paid will
		be refunded within 14 days.
	</p>

	<h2>Returns</h2>
	<p>
		Orders may be cancelled within 14 days of delivery by emailing
		<a href="mailto:{ordersEmail}">{ordersEmail}</a> with the order number. Items must be returned within
		14 days of confirmation, in the condition received, to:
	</p>
	<address>
		Refractions Label Ltd<br />
		Collective Auction Rooms<br />
		5-7 Buck Street<br />
		London NW1 8NJ<br />
		United Kingdom
	</address>
	<p>
		Return postage is paid by the customer. The item price and standard delivery charge will be
		refunded within 14 days of receipt of the items or proof of postage.
	</p>

	<h2>Damaged or faulty items</h2>
	<p>
		Email <a href="mailto:{ordersEmail}">{ordersEmail}</a> within 30 days of delivery with the order
		number and a photograph. A replacement or full refund, including postage, will be provided.
	</p>
	<p>Your statutory rights are not affected.</p>

	<!-- Collapsed to keep the page short; the form is still on the page and
		     opens with one click, which is all the regulations ask for. -->
	<details id="cancellation-form">
		<summary><h2>Cancellation form</h2></summary>
		<p>Optional. Email is sufficient.</p>
		<div class="form">
			<p class="form-to">
				To: Refractions Label Ltd, Collective Auction Rooms, 5-7 Buck Street, London NW1 8NJ, United
				Kingdom<br />
				{ordersEmail}
			</p>
			<p>
				I/We* hereby give notice that I/We* cancel my/our* contract of sale of the following goods:
			</p>
			<dl>
				{#each formFields as field (field)}
					<div class="field">
						<dt>{field}</dt>
						<dd></dd>
					</div>
				{/each}
			</dl>
			<p class="form-note">
				* Delete as appropriate. Signature required only if this form is sent on paper.
			</p>
		</div>
	</details>

	<p class="company">
		Refractions Label Ltd. Registered in England and Wales, company no. 16285919. Registered office:
		Collective Auction Rooms, 5-7 Buck Street, London NW1 8NJ, United Kingdom.
	</p>
</PolicyPage>

<style>
	details {
		margin-top: 2.5rem;
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		max-width: 48rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid rgb(3 24 3 / 0.2);
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '+';
		font-size: var(--text-ml);
		line-height: 1;
	}

	details[open] summary::after {
		content: '−';
	}

	details[open] summary {
		margin-bottom: 1rem;
	}

	summary h2 {
		margin: 0;
	}

	.form {
		border: 2px solid currentColor;
		padding: 1.5rem;
		max-width: 48rem;
	}

	.form-to {
		padding-bottom: 1rem;
		border-bottom: 1px solid rgb(3 24 3 / 0.2);
	}

	dl {
		margin: 0.5rem 0 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	/* Label on the left, a ruled line to write on to its right; stacked on phones. */
	.field {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.25rem;
	}

	@media (min-width: 640px) {
		.field {
			grid-template-columns: 16rem 1fr;
			align-items: end;
			gap: 1rem;
		}
	}

	dt {
		font-size: var(--text-xs);
		color: rgb(3 24 3 / 0.7);
	}

	dd {
		margin: 0;
		height: 1.75rem;
		border-bottom: 1px solid currentColor;
	}

	.form-note {
		font-size: var(--text-xs);
		color: rgb(3 24 3 / 0.7);
		margin: 0;
	}
</style>
