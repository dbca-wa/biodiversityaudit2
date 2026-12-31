import { useEffect, useMemo, useRef } from "react";
import {
	DataTable,
	type DataTableColumn,
} from "@/shared/components/data-table/DataTable";
import type { TnmAsset, TnmDataset } from "../utils/tnm-logic";

interface TnmDetailsProps {
	value: string;
	dataset: TnmDataset;
	assets: TnmAsset[];
}

/** The species or communities counted in one cell of a summary table. */
export const TnmDetails = ({ value, dataset, assets }: TnmDetailsProps) => {
	const ref = useRef<HTMLDivElement>(null);
	const community = dataset === "communities";

	useEffect(() => {
		ref.current?.scrollIntoView({ block: "start" });
	}, [value, dataset]);

	const columns = useMemo<DataTableColumn<TnmAsset>[]>(
		() => [
			{
				header: community ? "Community ID" : "Taxon",
				text: (row) => row.id,
				cell: (row) => row.id,
			},
			{
				header: community ? "Community Name" : "Common Name",
				text: (row) => row.name,
				cell: (row) => row.name,
			},
		],
		[community],
	);

	return (
		<div ref={ref} className="mt-3" aria-live="polite">
			<h2>
				{value} for {dataset}
			</h2>
			<DataTable
				columns={columns}
				rows={assets}
				getRowKey={(row) => row.id}
				caption={`${value} for ${dataset}`}
			/>
		</div>
	);
};
