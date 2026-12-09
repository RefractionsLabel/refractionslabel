import { loadEntry, toPlainText } from '$lib/content';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { attributes, markdown } = await loadEntry('insights', params.insight_id);
	return {
		attributes,
		content: markdown,
		meta: {
			title: attributes.title,
			description: toPlainText(attributes.description)
		}
	};
};
