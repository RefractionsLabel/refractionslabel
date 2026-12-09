import { loadEntry, toPlainText } from '$lib/content';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { attributes } = await loadEntry('radio', params.episode_id);
	return {
		attributes,
		meta: {
			title: [attributes.series, attributes.title].filter(Boolean).join(' – '),
			description: toPlainText(attributes.description),
			image: attributes.episode_art
		}
	};
};
