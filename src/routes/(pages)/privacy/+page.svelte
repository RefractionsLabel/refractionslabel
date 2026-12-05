<script lang="ts">
	import PolicyPage from '$lib/components/PolicyPage.svelte';

	const contactEmail = 'hello@refractionslabel.com';
</script>

<svelte:head>
	<meta
		name="description"
		content="How Refractions Label Ltd collects, uses and protects personal data from orders and the mailing list."
	/>
</svelte:head>

<PolicyPage heading={['Privacy']}>
	<p class="small">Last updated 5 December 2026</p>

	<h2>Data controller</h2>
	<p>
		Refractions Label Ltd. Registered in England and Wales, company no. 16285919. Registered office:
		Collective Auction Rooms, 5-7 Buck Street, London NW1 8NJ, United Kingdom. Data protection
		enquiries: <a href="mailto:{contactEmail}">{contactEmail}</a>.
	</p>

	<h2>Data collected</h2>
	<h3>Orders</h3>
	<p>
		Name, email address, delivery address, phone number (if provided) and order details. Used to
		process payment, deliver orders and handle returns. Legal basis: performance of a contract and
		compliance with accounting obligations. Card details are entered into Square's checkout and are
		not seen or stored by Refractions Label Ltd.
	</p>
	<h3>Mailing list</h3>
	<p>
		Email address, sign-up date and method, and email open and click activity. Used to send news
		about releases, events and the store. Legal basis: consent. Every email includes an unsubscribe
		link.
	</p>
	<p>
		The sign-up form is provided by MailerLite, whose script stores a sign-up ID in the browser to
		operate the form and recognise existing subscribers. No other cookies, analytics or advertising
		trackers are used.
	</p>
	<h3>Enquiries</h3>
	<p>
		Email address and message contents. Used to respond to enquiries. Legal basis: legitimate
		interests.
	</p>

	<h2>Data sharing</h2>
	<p>Personal data is shared only as needed with:</p>
	<ul>
		<li><strong>Square</strong>: checkout and payment processing.</li>
		<li>
			<strong>Delivery companies</strong>: name, address and contact details for delivery and
			delivery updates, plus customs information for orders outside the UK.
		</li>
		<li><strong>MailerLite</strong>: mailing list storage and email delivery.</li>
		<li><strong>Email provider</strong>: hosting of emails sent to Refractions Label Ltd.</li>
		<li>
			<strong>Website hosting and font providers</strong>: IP address, as part of serving the site.
		</li>
		<li>
			<strong>Accountants, HMRC and other authorities</strong>: where required by law.
		</li>
	</ul>
	<p>
		Personal data is not sold. Where providers process data outside the UK, transfers are covered by
		UK adequacy regulations or approved standard data protection contracts.
	</p>

	<h2>Retention</h2>
	<ul>
		<li>Order and payment records: 6 years from the end of the financial year of the order.</li>
		<li>
			Mailing list: until unsubscribe. The email address is then kept on a suppression list to
			prevent re-adding.
		</li>
		<li>Enquiries: up to 2 years after the last contact, unless related to an order.</li>
	</ul>

	<h2>Your rights</h2>
	<p>
		Access, rectification, erasure, restriction of processing, objection to processing and data
		portability. Consent may be withdrawn at any time. Requests to
		<a href="mailto:{contactEmail}">{contactEmail}</a> are answered within one month.
	</p>
	<p>
		Complaints: Information Commissioner's Office,
		<a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer"
			>ico.org.uk</a
		>, 0303 123 1113.
	</p>
</PolicyPage>
