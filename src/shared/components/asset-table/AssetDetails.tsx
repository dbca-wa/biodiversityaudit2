import { useEffect, useMemo, useRef } from "react";
import {
	DataTable,
	type DataTableColumn,
} from "@/shared/components/data-table/DataTable";
import type { DataRecord, DatasetField } from "@/shared/services/data/dataset";
import {
	THREAT_FIELDS,
	buildManagementRows,
	buildTrendTable,
	recordsWithThreats,
	type AssetKind,
	type DetailType,
	type ManagementRow,
	type TrendRow,
} from "./asset-logic";

export interface DetailSelection {
	type: DetailType;
	id: string;
}

interface AssetDetailsProps {
	selection: DetailSelection;
	kind: AssetKind;
	records: DataRecord[];
	fields: DatasetField[];
}

const TITLES: Record<DetailType, string> = {
	threats: "Threats",
	trends: "Trends",
	management: "Management",
};

const ThreatDetails = ({
	records,
	fields,
}: Pick<AssetDetailsProps, "records" | "fields">) => {
	const rows = useMemo(() => recordsWithThreats(records), [records]);
	const columns = useMemo<DataTableColumn<DataRecord>[]>(
		() =>
			THREAT_FIELDS.map((field) => ({
				header: fields.find((f) => f.id === field)?.label ?? field,
				text: (row) => row[field] ?? "",
				cell: (row) => row[field] ?? "",
			})),
		[fields],
	);
	return (
		<DataTable
			variant="grid"
			columns={columns}
			rows={rows}
			getRowKey={(_, index) => String(index)}
			initialSort={{ column: 0, direction: "desc" }}
			caption="Threat details"
		/>
	);
};

const TrendDetails = ({
	kind,
	records,
}: Pick<AssetDetailsProps, "kind" | "records">) => {
	const table = useMemo(() => buildTrendTable(kind, records), [kind, records]);
	const columns = useMemo<DataTableColumn<TrendRow>[]>(
		() =>
			table.headers.map((header, index) => ({
				header,
				text: (row) => (index === 0 ? row.type : row.cells[index - 1]),
				cell: (row) => (index === 0 ? row.type : row.cells[index - 1]),
			})),
		[table],
	);
	return (
		<>
			<DataTable
				variant="grid"
				columns={columns}
				rows={table.rows}
				getRowKey={(row) => row.type}
				paging={false}
				searching={false}
				ordering={false}
				caption="Trend details"
			/>
			<div className="text-[0.875em]">{table.footnote}</div>
		</>
	);
};

const BulletList = ({ values }: { values: string[] }) => (
	<ul>
		{values.map((value, index) => (
			<li key={`${index}-${value}`}>{value}</li>
		))}
	</ul>
);

const ManagementDetails = ({ records }: Pick<AssetDetailsProps, "records">) => {
	const rows = useMemo(() => buildManagementRows(records), [records]);
	const columns = useMemo<DataTableColumn<ManagementRow>[]>(
		() => [
			{
				header: "Type",
				width: "15%",
				text: (row) => row.type,
				cell: (row) => row.type,
			},
			{
				header: "Category",
				text: (row) => row.categories.join(" "),
				cell: (row) => <BulletList values={row.categories} />,
			},
			{
				header: "Potential Strategies",
				text: (row) => row.strategies.join(" "),
				cell: (row) => <BulletList values={row.strategies} />,
			},
		],
		[],
	);
	return (
		<DataTable
			variant="grid"
			columns={columns}
			rows={rows}
			getRowKey={(row) => row.type}
			paging={false}
			searching={false}
			ordering={false}
			caption="Management details"
		/>
	);
};

/** Threat, trend or management detail table for one asset or region. */
export const AssetDetails = ({
	selection,
	kind,
	records,
	fields,
}: AssetDetailsProps) => {
	const ref = useRef<HTMLElement>(null);

	useEffect(() => {
		ref.current?.scrollIntoView({ block: "start" });
	}, [selection]);

	return (
		<section ref={ref} className="mt-3" aria-live="polite">
			<h2>
				{TITLES[selection.type]} for{" "}
				<span className="italic">{selection.id}</span>
			</h2>
			{selection.type === "threats" && (
				<ThreatDetails records={records} fields={fields} />
			)}
			{selection.type === "trends" && (
				<TrendDetails kind={kind} records={records} />
			)}
			{selection.type === "management" && (
				<ManagementDetails records={records} />
			)}
		</section>
	);
};
