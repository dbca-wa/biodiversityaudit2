import type { AutocompleteOption } from "@/shared/components/autocomplete/autocomplete-logic";
import {
	groupBy,
	notEmpty,
	type DataRecord,
} from "@/shared/services/data/dataset";
import type { SummaryDatasetName } from "@/shared/services/data/groupRecords";

export interface AssetChoice {
	dataset: SummaryDatasetName;
}

export type AssetOption = AutocompleteOption<AssetChoice>;

const withName = (id: string, name: string | undefined): string =>
	notEmpty(name) ? `${id} (${name})` : id;

/** One option per species or community, in order of first appearance. */
export const buildAssetOptions = (
	records: DataRecord[],
	dataset: SummaryDatasetName,
): AssetOption[] => {
	const idField = dataset === "communities" ? "COMMUNITYID" : "NAMESCIEN";
	const nameField = dataset === "communities" ? "COMMUNITYNAME" : "NAMECOMMON";
	return [...groupBy(records, (record) => record[idField]).entries()].map(
		([id, group]) => ({
			value: id,
			label: withName(id, group[0][nameField]),
			meta: { dataset },
		}),
	);
};

/**
 * First option matching a term typed or linked to, preferring an exact
 * identifier over a partial match in the label.
 */
export const findInitialOption = (
	options: AssetOption[],
	term: string,
): AssetOption | undefined => {
	const needle = term.toLowerCase();
	return (
		options.find((option) => option.value.toLowerCase() === needle) ??
		options.find((option) => option.label.toLowerCase().includes(needle))
	);
};
