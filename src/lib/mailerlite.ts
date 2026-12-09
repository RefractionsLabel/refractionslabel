export type SubscribeStatus = 'idle' | 'sending' | 'done' | 'error';

type MailerLiteResponse = {
	success?: boolean;
	errors?: { fields?: Record<string, string[]> };
};

/** Posts a MailerLite embed form to its action URL and reports the outcome. */
export async function submitForm(
	form: HTMLFormElement
): Promise<{ ok: true } | { ok: false; message: string }> {
	const body = new URLSearchParams();
	for (const [key, value] of new FormData(form)) body.append(key, String(value));

	try {
		const res = await fetch(form.action, {
			method: 'POST',
			body,
			headers: { Accept: 'application/json' }
		});
		const data: MailerLiteResponse = await res.json();
		if (data.success) return { ok: true };
		const fieldError = Object.values(data.errors?.fields ?? {})[0]?.[0];
		return { ok: false, message: fieldError ?? 'Subscription failed. Please try again.' };
	} catch {
		return { ok: false, message: 'Subscription failed. Please try again.' };
	}
}
