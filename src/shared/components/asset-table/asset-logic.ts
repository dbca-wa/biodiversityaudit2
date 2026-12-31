import { notEmpty, type DataRecord } from "@/shared/services/data/dataset";

export type AssetKind = "species" | "community";
export type DetailType = "threats" | "trends" | "management";

/** First non-blank value of a field across a group of records, or "". */
export const firstValue = (records: DataRecord[], field: string): string =>
	records.map((record) => record[field]).find(notEmpty) ?? "";

const ZERO_NUMBER = /^\s*(\d+|\d*\.\d+)\s*$/;

/**
 * Value shown in a trend table cell: the first non-blank value, with a plain
 * zero shown as blank.
 */
export const trendValue = (records: DataRecord[], field: string): string => {
	const value = firstValue(records, field);
	return ZERO_NUMBER.test(value) && Number(value) === 0 ? "" : value;
};

/** Non-blank values of a field across a group of records. */
export const nonEmptyValues = (
	records: DataRecord[],
	field: string,
): string[] => records.map((record) => record[field]).filter(notEmpty);

/** Number of records that list a past pressure and a future threat. */
export const countThreats = (
	records: DataRecord[],
): { past: number; future: number } => ({
	past: nonEmptyValues(records, "PASTPRESSURES_CAT").length,
	future: nonEmptyValues(records, "FUTURETHREATS_CAT").length,
});

export interface TrendRow {
	type: string;
	cells: string[];
}

export interface TrendTable {
	headers: string[];
	rows: TrendRow[];
	footnote: string;
}

const SPECIES_TRENDS = (records: DataRecord[]): TrendTable => {
	const value = (field: string) => trendValue(records, field);
	return {
		headers: [
			"Trend Characteristic",
			"Raw #",
			"# Translocated",
			"Trend",
			"Trend Reliability",
		],
		rows: [
			{
				type: "ESU",
				cells: [
					value("KNOWNESU_NUM"),
					"N/A",
					value("KNOWNESU_TREND"),
					value("KNOWNESU_TRENDRELIAB"),
				],
			},
			{
				type: "Pop",
				cells: [
					value("KNOWNPOPS_NUM"),
					value("KNOWNPOPS_TRANS"),
					value("KNOWNPOPS_TREND"),
					value("KNOWNPOPS_TRENDRELIAB"),
				],
			},
			{
				type: "# Ind",
				cells: [
					value("MATIND_RAW"),
					"N/A",
					value("MATIND_TREND"),
					value("MATIND_TRENDRELIAB"),
				],
			},
			{
				type: "EOO",
				cells: [value("EOOAREA_RAW"), "N/A", value("EOOAREA_TREND"), "N/A"],
			},
			{
				type: "AOO",
				cells: [value("AOOAREA_RAW"), "N/A", value("AOOAREA_TREND"), "N/A"],
			},
		],
		footnote:
			"ESU: Evolutionary Significant Units \u00a0\u00a0\u00a0" +
			"Pop: Populations \u00a0\u00a0\u00a0" +
			"#Ind: Number of Mature Individuals \u00a0\u00a0\u00a0" +
			"EOO: Extent Of Occurrence  \u00a0\u00a0\u00a0" +
			"AOO: Area Of Occupancy",
	};
};

const COMMUNITY_TRENDS = (records: DataRecord[]): TrendTable => {
	const value = (field: string) => trendValue(records, field);
	return {
		headers: [
			"Trend Characteristic",
			"Raw #",
			"Degree of Degradation",
			"Severity of Degradation",
			"Trend",
			"Trend Reliability",
		],
		rows: [
			{
				type: "Occurrence",
				cells: [
					value("KNOWNOCC_NUM"),
					"N/A",
					"N/A",
					value("KNOWNOCC_TREND"),
					value("KNOWNOCC_TRENDRELIAB"),
				],
			},
			{
				type: "EOO",
				cells: [
					value("EOOAREA_RAW"),
					"N/A",
					"N/A",
					value("EOOAREA_TREND"),
					"N/A",
				],
			},
			{
				type: "AOO",
				cells: [
					value("AOOAREA_RAW"),
					"N/A",
					"N/A",
					value("AOOAREA_TREND"),
					"N/A",
				],
			},
			{
				type: "Abiotic",
				cells: [
					"N/A",
					value("DEGABIOTIC_EXTENTCAT"),
					value("DEGABIOTIC_SEVERITYCAT"),
					value("DEGABIOTIC_SEVERITYTREND"),
					value("DEGABIOTIC_RELIAB"),
				],
			},
			{
				type: "Biotic",
				cells: [
					"N/A",
					value("DEGBIOTIC_EXTENTCAT"),
					value("DEGBIOTIC_SEVERITYCAT"),
					value("DEGBIOTIC_SEVERITYTREND"),
					value("DEGBIOTIC_RELIAB"),
				],
			},
		],
		footnote:
			"EOO: Extent Of Occurrence  \u00a0\u00a0\u00a0AOO: Area Of Occupancy",
	};
};

export const buildTrendTable = (
	kind: AssetKind,
	records: DataRecord[],
): TrendTable =>
	kind === "species" ? SPECIES_TRENDS(records) : COMMUNITY_TRENDS(records);

export interface ManagementRow {
	type: string;
	categories: string[];
	strategies: string[];
}

const MANAGEMENT_TYPES: [string, string][] = [
	["Research", "RESEARCH"],
	["Evaluation", "EVALUATION"],
	["Conservation Planning", "CONSPLAN"],
	["Direct Intervention", "DIRECT"],
	["Indirect Intervention", "INDIRECT"],
	["Other", "OTHER"],
];

export const buildManagementRows = (records: DataRecord[]): ManagementRow[] =>
	MANAGEMENT_TYPES.map(([type, key]) => ({
		type,
		categories: nonEmptyValues(records, `MANREQ_${key}_CAT`),
		strategies: nonEmptyValues(records, `MANREQ_${key}_SPECIFY`),
	}));

/** Fields shown in the threat details table. */
export const THREAT_FIELDS = [
	"PASTPRESSURES_CAT",
	"PASTPRESSURES_SPECIFY",
	"FUTURETHREATS_CAT",
	"FUTURETHREATS_SPECIFY",
	"RECOVERYPLANCOMMENCE",
] as const;

/** Records that have a value in at least one of the threat fields. */
export const recordsWithThreats = (records: DataRecord[]): DataRecord[] =>
	records.filter((record) =>
		THREAT_FIELDS.some((field) => notEmpty(record[field])),
	);
