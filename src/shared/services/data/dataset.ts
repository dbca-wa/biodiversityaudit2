import Papa from "papaparse";

export type DataRecord = Record<string, string>;

export interface DatasetField {
	id: string;
	label: string;
}

export interface Dataset {
	fields: DatasetField[];
	records: DataRecord[];
}

/**
 * Parses an audit CSV. The first row holds the column ids and the second row
 * holds their display labels; every following row is a record. Surrounding
 * whitespace is trimmed from every value.
 */
export const parseDataset = (text: string): Dataset => {
	const result = Papa.parse<string[]>(text.replace(/^\uFEFF/, ""), {
		skipEmptyLines: "greedy",
		transform: (value) => value.trim(),
	});
	const [ids = [], labels = [], ...rows] = result.data;
	const fields = ids.map((id, index) => ({
		id,
		label: labels[index] ?? id,
	}));
	const records = rows.map((row) => {
		const record: DataRecord = {};
		fields.forEach((field, index) => {
			record[field.id] = row[index] ?? "";
		});
		return record;
	});
	return { fields, records };
};

export const fetchDataset = async (url: string): Promise<Dataset> => {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Failed to load ${url}: ${response.status}`);
	}
	// The browser decodes as UTF-8. A few source cells hold single-byte
	// characters that show as the replacement character, as they always have.
	return parseDataset(await response.text());
};

/** True when a cell holds something other than blank space. */
export const notEmpty = (value: string | null | undefined): boolean =>
	value !== null && value !== undefined && value.trim().length > 0;

/** Groups records by a field, keeping first-seen key order. */
export const groupBy = <T>(
	items: T[],
	key: (item: T) => string,
): Map<string, T[]> => {
	const groups = new Map<string, T[]>();
	for (const item of items) {
		const group = key(item);
		const existing = groups.get(group);
		if (existing) existing.push(item);
		else groups.set(group, [item]);
	}
	return groups;
};
