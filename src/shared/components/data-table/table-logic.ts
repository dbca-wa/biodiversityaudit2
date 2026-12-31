export type SortDirection = "asc" | "desc";

export interface SortState {
	column: number;
	direction: SortDirection;
}

const NUMERIC = /^[-+]?\d+(\.\d+)?$/;

/** Splits a search box value into lower-cased words. */
const searchWords = (query: string): string[] =>
	query.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Smart search: a row matches when every word of the query appears somewhere
 * in the row's text (case-insensitive), regardless of order.
 */
export const matchesQuery = (rowTexts: string[], query: string): boolean => {
	const words = searchWords(query);
	if (words.length === 0) return true;
	const haystack = rowTexts.join(" ").toLowerCase();
	return words.every((word) => haystack.includes(word));
};

/**
 * Returns the row indexes in sorted order. A column whose values are all
 * numbers sorts numerically, otherwise values compare as lower-case strings.
 * Equal values keep their original order when ascending and reverse it when
 * descending.
 */
export const sortIndexes = (
	values: string[],
	direction: SortDirection,
): number[] => {
	const numeric = values.every((value) => value === "" || NUMERIC.test(value));
	const keys = values.map((value) =>
		numeric ? (value === "" ? -Infinity : Number(value)) : value.toLowerCase(),
	);
	const factor = direction === "asc" ? 1 : -1;
	return values
		.map((_, index) => index)
		.sort((a, b) => {
			if (keys[a] < keys[b]) return -factor;
			if (keys[a] > keys[b]) return factor;
			return direction === "asc" ? a - b : b - a;
		});
};

export type PageButton = number | "ellipsis";

/**
 * Page buttons for a pager showing at most seven numbered entries, with
 * ellipses standing in for skipped ranges. Pages are zero based.
 */
export const pageButtons = (page: number, pages: number): PageButton[] => {
	const buttons = 7;
	const half = Math.floor(buttons / 2);
	const range = (start: number, end: number): number[] =>
		Array.from({ length: Math.max(end - start, 0) }, (_, i) => start + i);

	if (pages <= buttons) return range(0, pages);
	if (page <= half) {
		return [...range(0, buttons - 2), "ellipsis", pages - 1];
	}
	if (page >= pages - 1 - half) {
		return [0, "ellipsis", ...range(pages - (buttons - 2), pages)];
	}
	return [
		0,
		"ellipsis",
		...range(page - half + 2, page + half - 1),
		"ellipsis",
		pages - 1,
	];
};
