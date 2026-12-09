import { format } from 'date-fns';

const londonParts = new Intl.DateTimeFormat('en-GB', {
	timeZone: 'Europe/London',
	year: 'numeric',
	month: 'numeric',
	day: 'numeric'
});

/** Formats the calendar day a date falls on in London, whatever the timezone of the server or browser. */
export function formatDate(date: Date | string | number, pattern: string): string {
	const parts = Object.fromEntries(
		londonParts.formatToParts(new Date(date)).map((p) => [p.type, p.value])
	);
	return format(new Date(+parts.year, +parts.month - 1, +parts.day), pattern);
}
