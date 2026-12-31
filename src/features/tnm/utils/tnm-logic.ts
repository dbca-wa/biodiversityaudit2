import { notEmpty, type DataRecord } from "@/shared/services/data/dataset";

export type TnmDataset = "flora" | "fauna" | "communities" | "wetlands";

export interface TnmAsset {
	id: string;
	name: string;
}

/** Assets grouped by the category value they were recorded under. */
export type ValueGroups = Map<string, TnmAsset[]>;

/** Group of category values per dataset and per bucket (for example "population"). */
export type TnmBuckets = Record<TnmDataset, Record<string, ValueGroups>>;

export interface BucketSpec {
	bucket: string;
	/** Fields whose values are collected into the bucket. */
	fields: string[];
}

export interface ColumnRef {
	dataset: TnmDataset;
	bucket: string;
}

const isNotApplicable = (value: string): boolean =>
	value.trim().toUpperCase() === "N/A";

const ASSET_FIELDS = {
	species: { id: "NAMESCIEN", name: "NAMECOMMON" },
	communities: { id: "COMMUNITYID", name: "COMMUNITYNAME" },
};

/**
 * Collects, for one dataset's records, the assets recorded under each value of
 * each bucket's fields. An asset is counted once per value, however many
 * records mention it. Blank and "N/A" values are ignored.
 */
export const collectBuckets = (
	records: DataRecord[],
	kind: "species" | "communities",
	specs: BucketSpec[],
): Record<string, ValueGroups> => {
	const fields = ASSET_FIELDS[kind];
	const result: Record<string, ValueGroups> = {};
	for (const spec of specs) result[spec.bucket] ??= new Map();

	for (const record of records) {
		const asset: TnmAsset = {
			id: record[fields.id],
			name: record[fields.name] ?? "",
		};
		for (const spec of specs) {
			for (const field of spec.fields) {
				const value = record[field];
				if (!notEmpty(value) || isNotApplicable(value)) continue;
				const groups = result[spec.bucket];
				const assets = groups.get(value);
				if (!assets) groups.set(value, [asset]);
				else if (!assets.some((existing) => existing.id === asset.id)) {
					assets.push(asset);
				}
			}
		}
	}
	return result;
};

/** Distinct values across the given columns, in order of first appearance. */
export const rowValues = (
	buckets: TnmBuckets,
	sources: ColumnRef[],
): string[] => {
	const values = new Set<string>();
	for (const { dataset, bucket } of sources) {
		for (const value of buckets[dataset][bucket]?.keys() ?? []) {
			values.add(value);
		}
	}
	return [...values];
};

export const countFor = (
	buckets: TnmBuckets,
	column: ColumnRef,
	value: string,
): number => buckets[column.dataset][column.bucket]?.get(value)?.length ?? 0;
