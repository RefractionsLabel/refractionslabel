import { slugOf } from '$lib/content';
import { getStoreItems } from '$lib/store';

export const prerender = true;

const SITE = 'https://refractionslabel.com';

const sections = ['releases', 'radio', 'events', 'insights', 'store', 'contact'];
const policies = ['shipping', 'returns', 'privacy'];

const collections = {
	releases: import.meta.glob('$lib/_content/releases/*.md'),
	radio: import.meta.glob('$lib/_content/radio/*.md'),
	events: import.meta.glob('$lib/_content/events/*.md'),
	insights: import.meta.glob('$lib/_content/insights/*.md')
};

export const GET = () => {
	const paths = [
		'/',
		...sections.map((s) => `/${s}`),
		...Object.entries(collections).flatMap(([name, files]) =>
			Object.keys(files).map((p) => `/${name}/${encodeURIComponent(slugOf(p))}`)
		),
		...getStoreItems()
			.filter((item) => item.attributes.hide_date)
			.map((item) => `/store/${encodeURIComponent(item.slug)}`),
		...policies.map((s) => `/${s}`)
	];
	const urls = paths.map((p) => `\t<url><loc>${SITE}${p}</loc></url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
