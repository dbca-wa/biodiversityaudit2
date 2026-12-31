import type { BucketSpec, ColumnRef } from "./tnm-logic";

export interface HeaderCell {
	label: string;
	colSpan?: number;
	rowSpan?: number;
	centre?: boolean;
}

export interface TnmQuestion {
	id: string;
	title: string;
	description: string;
	/** What the rows of the summary table are called in the details heading. */
	headerRows: HeaderCell[][];
	speciesBuckets: BucketSpec[];
	communityBuckets: BucketSpec[];
	/** Columns of counts, left to right. */
	columns: ColumnRef[];
	/** Where the row labels come from, in order of precedence. */
	rowSources: ColumnRef[];
}

const col = (dataset: ColumnRef["dataset"], bucket: string): ColumnRef => ({
	dataset,
	bucket,
});

const pairs = (
	datasets: ColumnRef["dataset"][],
	buckets: string[],
): ColumnRef[] =>
	datasets.flatMap((dataset) => buckets.map((bucket) => col(dataset, bucket)));

const group = (label: string): HeaderCell => ({
	label,
	colSpan: 2,
	centre: true,
});

export const TNM_QUESTIONS: TnmQuestion[] = [
	{
		id: "T1",
		title:
			"Trend by biodiversity asset (measures of change in condition over time).",
		description:
			"This question cumulatively addresses questions regarding which biodiversity assets have increased/decreased/remained static and why and provides counts and totals (from which it is possible to then display graphically and or as proportions) for either whole of State or individual subregions.  For species, the most informative metrics are numbers of populations and mature individuals whereas for ecological communities these are number of occurrences and area of occupancy.",
		headerRows: [
			[
				{ label: "Trend", rowSpan: 2 },
				{ label: "Threatened flora", colSpan: 2 },
				{ label: "Threatened fauna", colSpan: 2 },
				{
					label: "Threatened/priority ecological communities",
					colSpan: 2,
				},
			],
			[
				{ label: "Number of populations" },
				{ label: "Number of mature individuals" },
				{ label: "Number of populations" },
				{ label: "Number of mature individuals" },
				{ label: "Number of occurrences" },
				{ label: "Area of occupancy" },
			],
		],
		speciesBuckets: [
			{ bucket: "population", fields: ["KNOWNPOPS_TREND"] },
			{ bucket: "mature", fields: ["MATIND_TREND"] },
		],
		communityBuckets: [
			{ bucket: "occurrence", fields: ["KNOWNOCC_TREND"] },
			{ bucket: "aoo", fields: ["AOOAREA_TREND"] },
		],
		columns: [
			col("flora", "population"),
			col("flora", "mature"),
			col("fauna", "population"),
			col("fauna", "mature"),
			col("communities", "occurrence"),
			col("communities", "aoo"),
		],
		// Trends that only appear under area of occupancy get no row.
		rowSources: [
			col("fauna", "population"),
			col("fauna", "mature"),
			col("flora", "population"),
			col("flora", "mature"),
			col("communities", "occurrence"),
		],
	},
	{
		id: "T3",
		title: "Past pressures and future threats by biodiversity asset.",
		description:
			"This question addresses the landscape level pressures which currently affect threatened species and ecological communities and the addition of future threats provides direction on planning needs (numbers in blue are the count). In most cases, the list of past pressures and future threats is quite similar, with the important exception of development projects which are planned/possible but have not occurred yet.",
		headerRows: [
			[
				{ label: "Past Pressures and Future Threats" },
				group("Threatened Flora"),
				group("Threatened Fauna"),
				group("Threatened Ecological Communities"),
			],
			[
				{ label: "Pressure/threat category" },
				...Array.from({ length: 3 }, () => [
					{ label: "Past pressure (2002-2013)", centre: true },
					{ label: "Future threat (2013 to 2033)", centre: true },
				]).flat(),
			],
		],
		speciesBuckets: [
			{ bucket: "past", fields: ["PASTPRESSURES_CAT"] },
			{ bucket: "future", fields: ["FUTURETHREATS_CAT"] },
		],
		communityBuckets: [
			{ bucket: "past", fields: ["PASTPRESSURES_CAT"] },
			{ bucket: "future", fields: ["FUTURETHREATS_CAT"] },
		],
		columns: pairs(["flora", "fauna", "communities"], ["past", "future"]),
		rowSources: pairs(["fauna", "flora", "communities"], ["past", "future"]),
	},
	{
		id: "T4",
		title: "Research and Conservation Planning",
		description: "",
		headerRows: [
			[
				{ label: "Research and Conservation Planning Needs" },
				group("Threatened Flora"),
				group("Threatened Fauna"),
				group("Threatened Ecological Communities"),
				group("Wetlands"),
			],
			[
				{ label: "Category" },
				...Array.from({ length: 4 }, () => [
					{ label: "Research", centre: true },
					{ label: "Conservation Planning", centre: true },
				]).flat(),
			],
		],
		speciesBuckets: [
			{ bucket: "research", fields: ["MANREQ_RESEARCH_CAT"] },
			{ bucket: "consplan", fields: ["MANREQ_CONSPLAN_CAT"] },
		],
		communityBuckets: [
			{ bucket: "research", fields: ["MANREQ_RESEARCH_CAT"] },
			{ bucket: "consplan", fields: ["MANREQ_CONSPLAN_CAT"] },
		],
		columns: pairs(
			["flora", "fauna", "communities", "wetlands"],
			["research", "consplan"],
		),
		rowSources: pairs(
			["fauna", "flora", "communities", "wetlands"],
			["research", "consplan"],
		),
	},
	{
		id: "T5",
		title: "Evaluation, direct management and indirect management.",
		description: "",
		headerRows: [
			[
				{ label: "Category" },
				{ label: "Threatened Flora", centre: true },
				{ label: "Threatened Fauna", centre: true },
				{ label: "Ecological Communities", centre: true },
				{ label: "Wetlands", centre: true },
			],
		],
		speciesBuckets: [
			{
				bucket: "management",
				fields: [
					"MANREQ_EVALUATION_CAT",
					"MANREQ_DIRECT_CAT",
					"MANREQ_INDIRECT_CAT",
				],
			},
		],
		communityBuckets: [
			{
				bucket: "management",
				fields: [
					"MANREQ_EVALUATION_CAT",
					"MANREQ_DIRECT_CAT",
					"MANREQ_INDIRECT_CAT",
				],
			},
		],
		columns: pairs(
			["flora", "fauna", "communities", "wetlands"],
			["management"],
		),
		rowSources: pairs(
			["fauna", "flora", "communities", "wetlands"],
			["management"],
		),
	},
];
