import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
	DataTable,
	type DataTableColumn,
} from "@/shared/components/data-table/DataTable";
import type { DataRecord, DatasetField } from "@/shared/services/data/dataset";
import { AssetDetails, type DetailSelection } from "./AssetDetails";
import {
	countThreats,
	firstValue,
	type AssetKind,
	type DetailType,
} from "./asset-logic";

export type SummaryDataset = "fauna" | "flora" | "communities";

/** "asset" lists the assets found in a region; "region" lists the regions an asset occurs in. */
export type SummaryMode = "asset" | "region";

interface SummaryRow {
	id: string;
	records: DataRecord[];
}

interface AssetSummaryTableProps {
	dataset: SummaryDataset;
	mode: SummaryMode;
	groups: Map<string, DataRecord[]>;
	fields: DatasetField[];
}

const kindOf = (dataset: SummaryDataset): AssetKind =>
	dataset === "communities" ? "community" : "species";

const regionTypeOf = (dataset: SummaryDataset): string =>
	dataset === "communities" ? "community" : dataset;

const DetailLink = ({
	label,
	onClick,
}: {
	label: string;
	onClick: () => void;
}) => (
	<button
		type="button"
		aria-label={label}
		onClick={onClick}
		className="cursor-pointer text-link"
	>
		details
	</button>
);

/**
 * Summary table of threatened species or communities, with links to open the
 * threat, trend and management details for a row beneath it.
 */
export const AssetSummaryTable = ({
	dataset,
	mode,
	groups,
	fields,
}: AssetSummaryTableProps) => {
	const [selection, setSelection] = useState<DetailSelection | null>(null);
	const kind = kindOf(dataset);

	const rows = useMemo<SummaryRow[]>(
		() => [...groups.entries()].map(([id, records]) => ({ id, records })),
		[groups],
	);

	const open = (type: DetailType, id: string) => setSelection({ type, id });

	const columns = useMemo<DataTableColumn<SummaryRow>[]>(() => {
		const idColumn: DataTableColumn<SummaryRow> =
			mode === "asset"
				? {
						header: kind === "community" ? "Community ID" : "Taxon",
						width: kind === "community" ? "10%" : "15%",
						text: (row) => row.id,
						cell: (row) => (
							<span className="italic">
								<Link
									to={`/assets/${kind}/${encodeURIComponent(row.id)}`}
									title="click to view asset information."
								>
									{row.id}
								</Link>
							</span>
						),
					}
				: {
						header: "Subregion",
						width: kind === "community" ? "10%" : "20%",
						text: (row) => row.id,
						cell: (row) => (
							<Link
								to={`/regions/${regionTypeOf(dataset)}/${encodeURIComponent(row.id)}`}
								title="click to view regional information."
							>
								{row.id}
							</Link>
						),
					};

		const regionColumn: DataTableColumn<SummaryRow> = {
			header: "DPaW Region",
			width: kind === "community" ? "10%" : "30%",
			text: (row) => row.records[0].DPAWREGION ?? "",
			cell: (row) => row.records[0].DPAWREGION ?? "",
		};

		const nameColumn: DataTableColumn<SummaryRow> =
			kind === "community"
				? {
						header: "Community Name",
						width: mode === "asset" ? "40%" : "30%",
						text: (row) => row.records[0].COMMUNITYNAME ?? "",
						cell: (row) => row.records[0].COMMUNITYNAME ?? "",
					}
				: {
						header: "Common Name",
						width: "20%",
						text: (row) => row.records[0].NAMECOMMON ?? "",
						cell: (row) => row.records[0].NAMECOMMON ?? "",
					};

		const distributionColumn: DataTableColumn<SummaryRow> = {
			header: "Distribution",
			width: "20%",
			text: (row) => firstValue(row.records, "DIST"),
			cell: (row) => firstValue(row.records, "DIST"),
		};

		const threatText = (row: SummaryRow): string => {
			const { past, future } = countThreats(row.records);
			return `Past:\u00a0${past} Future:\u00a0${future}`;
		};

		const tailWidth = kind === "community" ? "12.5%" : "11%";
		const threatWidth = kind === "community" ? "12.5%" : "12%";

		const tail: DataTableColumn<SummaryRow>[] = [
			{
				header: "Threats",
				width: threatWidth,
				text: (row) => `${threatText(row)} details`,
				cell: (row) => {
					const { past, future } = countThreats(row.records);
					return (
						<div className="flex flex-col">
							<div className="mb-[5px] flex gap-[10px]">
								<span>Past:&nbsp;{past}</span>
								<span>Future:&nbsp;{future}</span>
							</div>
							<div className="mt-[3px]">
								<DetailLink
									label={`Threat details for ${row.id}`}
									onClick={() => open("threats", row.id)}
								/>
							</div>
						</div>
					);
				},
			},
			{
				header: "Status WA",
				width: tailWidth,
				text: (row) => firstValue(row.records, "STATUSWA"),
				cell: (row) => firstValue(row.records, "STATUSWA"),
			},
			{
				header: "Trends",
				width: tailWidth,
				text: () => "details",
				cell: (row) => (
					<DetailLink
						label={`Trend details for ${row.id}`}
						onClick={() => open("trends", row.id)}
					/>
				),
			},
			{
				header: "Management Options",
				width: tailWidth,
				text: () => "details",
				cell: (row) => (
					<DetailLink
						label={`Management details for ${row.id}`}
						onClick={() => open("management", row.id)}
					/>
				),
			},
		];

		const middle: DataTableColumn<SummaryRow>[] =
			mode === "asset"
				? kind === "community"
					? [nameColumn]
					: [nameColumn, distributionColumn]
				: kind === "community"
					? [regionColumn, nameColumn]
					: [regionColumn];

		return [idColumn, ...middle, ...tail];
	}, [dataset, kind, mode]);

	const selected: ReactNode = selection && (
		<AssetDetails
			key={`${selection.type}-${selection.id}`}
			selection={selection}
			kind={kind}
			records={groups.get(selection.id) ?? []}
			fields={fields}
		/>
	);

	return (
		<>
			<DataTable
				columns={columns}
				rows={rows}
				getRowKey={(row) => row.id}
				caption="Summary"
			/>
			{selected}
		</>
	);
};
