import { useMemo, useState } from "react";
import { Autocomplete } from "@/shared/components/autocomplete/Autocomplete";
import { AssetSummaryTable } from "@/shared/components/asset-table/AssetSummaryTable";
import { useDataset } from "@/shared/services/data/useDataset";
import { groupByRegionForAsset } from "@/shared/services/data/groupRecords";
import { findInitialOption, type AssetOption } from "../utils/asset-options";

interface AssetSearchProps {
	/** Singular noun for the asset type, for example "species". */
	noun: string;
	label: string;
	options: AssetOption[];
	/** Identifier from the URL to preselect. */
	initialId?: string;
	/** Text appended to the summary heading for an option. */
	headingFor: (option: AssetOption) => string;
}

/** Search box for one asset type, with the regional summary of the chosen asset. */
export const AssetSearch = ({
	noun,
	label,
	options,
	initialId,
	headingFor,
}: AssetSearchProps) => {
	const [text, setText] = useState<string | null>(null);
	const [picked, setPicked] = useState<AssetOption | undefined>(undefined);

	const initial = useMemo(
		() => (initialId ? findInitialOption(options, initialId) : undefined),
		[options, initialId],
	);
	const selected = picked ?? initial;
	const inputValue = text ?? initial?.value ?? "";

	const dataset = selected?.meta?.dataset;
	const { data } = useDataset(dataset ?? "fauna");
	const groups = useMemo(
		() =>
			selected && dataset && data
				? groupByRegionForAsset(data.records, dataset, selected.value)
				: null,
		[selected, dataset, data],
	);

	return (
		<div>
			<div className="mt-[30px] md:w-8/12">
				<span className="text-[0.875em]">
					Search for a {noun} by starting to type in the box below.
				</span>
				<Autocomplete
					label={label}
					options={options}
					value={inputValue}
					onValueChange={(value) => {
						setText(value);
					}}
					onSelect={(option) => setPicked(option)}
				/>
			</div>
			{selected && dataset && data && groups && (
				<div className="mt-[50px]">
					<h3 className="md:w-8/12">Summary for: {headingFor(selected)}</h3>
					<AssetSummaryTable
						key={`${dataset}-${selected.value}`}
						dataset={dataset}
						mode="region"
						groups={groups}
						fields={data.fields}
					/>
				</div>
			)}
		</div>
	);
};
