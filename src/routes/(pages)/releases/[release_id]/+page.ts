import { loadEntry, toPlainText } from '$lib/content';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { attributes } = await loadEntry('releases', params.release_id);
	return {
		attributes,
		meta: {
			title: [attributes.artist, attributes.title].filter(Boolean).join(' – '),
			description: toPlainText(attributes.description),
			image: attributes.cover_art
		}
	};
};
