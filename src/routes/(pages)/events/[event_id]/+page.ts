import { loadEntry, toPlainText } from '$lib/content';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { attributes } = await loadEntry('events', params.event_id);
	return {
		attributes,
		meta: {
			title: attributes.title,
			description: toPlainText(attributes.description),
			image: attributes.event_art
		}
	};
};
