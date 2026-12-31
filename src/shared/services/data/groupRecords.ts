import { groupBy, type DataRecord } from "./dataset";

export type SummaryDatasetName = "fauna" | "flora" | "communities";

/** Field that identifies an asset within each dataset. */
export const ASSET_ID_FIELD: Record<SummaryDatasetName, string> = {
	fauna: "NAMESCIEN",
	flora: "NAMESCIEN",
	communities: "COMMUNITYID",
};

/** Records for one subregion, grouped by asset (species or community). */
export const groupByAssetInRegion = (
	records: DataRecord[],
	dataset: SummaryDatasetName,
	regionCode: string,
): Map<string, DataRecord[]> =>
	groupBy(
		records.filter((record) => record.SCALE === regionCode),
		(record) => record[ASSET_ID_FIELD[dataset]],
	);

/** Records for one asset, grouped by the subregion (scale) they apply to. */
export const groupByRegionForAsset = (
	records: DataRecord[],
	dataset: SummaryDatasetName,
	assetId: string,
): Map<string, DataRecord[]> =>
	groupBy(
		records.filter((record) => record[ASSET_ID_FIELD[dataset]] === assetId),
		(record) => record.SCALE,
	);
