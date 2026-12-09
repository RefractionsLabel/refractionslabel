import { error } from '@sveltejs/kit';
import { marked } from 'marked';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Attributes = Record<string, any>;
export type Entry = { attributes: Attributes; markdown: string };

/** What the root layout puts in <head> for a page: tab title, description, share image. */
export type PageMeta = { title?: string; description?: string; image?: string };

const loaders = {
	releases: import.meta.glob<Entry>('$lib/_content/releases/*.md'),
	radio: import.meta.glob<Entry>('$lib/_content/radio/*.md'),
	events: import.meta.glob<Entry>('$lib/_content/events/*.md'),
	insights: import.meta.glob<Entry>('$lib/_content/insights/*.md')
};

/** File name without .md, normalised so accented names match the URL however the file system stored them. */
export const slugOf = (path: string) =>
	(path.split('/').at(-1) ?? '').replace(/\.md$/, '').normalize('NFC');

export async function loadEntry(collection: keyof typeof loaders, slug: string): Promise<Entry> {
	const files = loaders[collection];
	const path = Object.keys(files).find((p) => slugOf(p) === slug.normalize('NFC'));
	if (!path) error(404, 'Not found');
	return files[path]();
}

const entities: Record<string, string> = {
	'&amp;': '&',
	'&lt;': '<',
	'&gt;': '>',
	'&quot;': '"',
	'&#39;': "'"
};

/** Markdown to a single line of plain text, cut at a word boundary for meta descriptions. */
export function toPlainText(markdown: unknown, max = 160): string {
	if (typeof markdown !== 'string' || !markdown.trim()) return '';
	const html = marked.parse(markdown, { async: false });
	const text = html
		.replace(/<[^>]*>/g, ' ')
		.replace(/&(amp|lt|gt|quot|#39);/g, (m) => entities[m])
		.replace(/\s+/g, ' ')
		.trim();
	if (text.length <= max) return text;
	return text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[\s,.;:–—-]+$/, '') + '…';
}
