import { error } from '@sveltejs/kit';
import { toPlainText } from '$lib/content';
import { getStoreItem } from '$lib/store';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const item = getStoreItem(params.item_id);
	if (!item) error(404, 'Not found');
	const { attributes } = item;
	return {
		attributes,
		meta: {
			title: attributes.hide_date ? attributes.title : `${attributes.artist} – ${attributes.title}`,
			description: toPlainText(attributes.description),
			image: attributes.cover_art
		}
	};
};
