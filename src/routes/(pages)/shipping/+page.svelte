<script lang="ts">
	import PolicyPage from '$lib/components/PolicyPage.svelte';

	const ordersEmail = 'orders@refractionslabel.com';

	// Keep in step with the shipping rates set in Square.
	const rates = [
		{ zone: 'United Kingdom', countries: '', price: '£4.99' },
		{
			zone: 'Europe',
			countries:
				'Andorra, Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Monaco, Netherlands, Norway, Poland, Portugal, Romania, San Marino, Slovakia, Slovenia, Spain, Sweden, Switzerland and Vatican City',
			price: '£9.99'
		},
		{
			zone: 'United States and Australia',
			countries: 'All 50 states and the District of Columbia',
			price: '£12.49'
		},
		{ zone: 'Canada, New Zealand and South Africa', countries: '', price: '£15.99' },
		{ zone: 'Rest of the world', countries: '', price: '£19.99' }
	];

	// Typical transit times from dispatch. Estimates only.
	const transit = [
		{ zone: 'United Kingdom', time: '1–3 working days' },
		{ zone: 'Europe', time: '3–7 working days' },
		{ zone: 'United States and Australia', time: '5–10 working days' },
		{ zone: 'Canada, New Zealand and South Africa', time: '7–14 working days' },
		{ zone: 'Rest of the world', time: '7–21 working days' }
	];
</script>

<svelte:head>
	<meta
		name="description"
		content="Shipping destinations, costs, dispatch and delivery times for orders from Refractions Label Ltd."
	/>
</svelte:head>

<PolicyPage heading={['Shipping']}>
	<h2>Shipping rates</h2>
	<p>
		Shipping is charged once per order, regardless of the number of items, and is shown at checkout
		before payment.
	</p>
	<table>
		<thead>
			<tr>
				<th scope="col">Destination</th>
				<th scope="col">Per order</th>
			</tr>
		</thead>
		<tbody>
			{#each rates as rate (rate.zone)}
				<tr>
					<td>
						{rate.zone}
						{#if rate.countries}<br /><span class="small">{rate.countries}</span>{/if}
					</td>
					<td>{rate.price}</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<h2>Dispatch</h2>
	<p>
		Orders are dispatched within 3 working days of payment (Monday to Friday, excluding UK bank
		holidays).
	</p>

	<h2>Delivery times</h2>
	<p>Estimated delivery times from dispatch:</p>
	<table>
		<tbody>
			{#each transit as row (row.zone)}
				<tr>
					<td>{row.zone}</td>
					<td>{row.time}</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<p class="small">Customs checks and carrier delays may extend delivery times outside the UK.</p>

	<h2>Import VAT (EU)</h2>
	<p>
		Refractions Label Ltd is not registered for the EU Import One-Stop Shop (IOSS). Prices and
		shipping costs do not include EU VAT. Import VAT at the destination country's rate, plus a
		carrier handling fee, is payable by the recipient before delivery.
	</p>

	<h2>Import duties and taxes (outside UK and EU)</h2>
	<p>
		Import duties, taxes and carrier handling fees may apply. These are payable by the recipient and
		are not included in prices or shipping costs.
	</p>

	<h2>Lost and delayed parcels</h2>
	<p>
		Orders remain the seller's responsibility until delivered. Orders not received within the
		estimated delivery time should be reported to <a href="mailto:{ordersEmail}">{ordersEmail}</a>
		with the order number. Parcels confirmed lost by the carrier are replaced or refunded in full, including
		shipping.
	</p>
	<p>Damaged items: see <a href="/returns">Returns &amp; cancellations</a>.</p>
</PolicyPage>
