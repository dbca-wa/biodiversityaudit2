import { useId, useMemo, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { Pagination } from "./Pagination";
import { matchesQuery, sortIndexes, type SortState } from "./table-logic";

export interface DataTableColumn<T> {
	header: string;
	/** Visible cell content. */
	cell: (row: T) => ReactNode;
	/** Plain text used for sorting and searching. Defaults to the cell text. */
	text: (row: T) => string;
	/** Width as a CSS length, for tables with fixed column proportions. */
	width?: string;
	sortable?: boolean;
	className?: string;
}

interface DataTableProps<T> {
	columns: DataTableColumn<T>[];
	rows: T[];
	getRowKey: (row: T, index: number) => string;
	/** Enables the page size selector, pager and entry count. */
	paging?: boolean;
	searching?: boolean;
	ordering?: boolean;
	initialSort?: SortState | null;
	caption?: string;
	className?: string;
	/** "grid" adds striping, row hover, cell borders and tighter padding. */
	variant?: "plain" | "grid";
}

const PAGE_SIZES = [10, 25, 50, 100];

const sortIcon = (direction: SortState["direction"] | null) => (
	<span
		aria-hidden
		className="ml-auto flex shrink-0 flex-col text-[0.6rem] leading-[0.7]"
	>
		<span className={direction === "asc" ? "opacity-100" : "opacity-25"}>
			▲
		</span>
		<span className={direction === "desc" ? "opacity-100" : "opacity-25"}>
			▼
		</span>
	</span>
);

/** Sortable, searchable, paged table. */
export const DataTable = <T,>({
	columns,
	rows,
	getRowKey,
	paging = true,
	searching = true,
	ordering = true,
	initialSort = { column: 0, direction: "asc" },
	caption,
	className,
	variant = "plain",
}: DataTableProps<T>) => {
	const grid = variant === "grid";
	const cellPadding = grid ? "p-1" : "p-2";
	const id = useId();
	const [query, setQuery] = useState("");
	const [pageSize, setPageSize] = useState(10);
	const [page, setPage] = useState(0);
	const [sort, setSort] = useState<SortState | null>(
		ordering ? initialSort : null,
	);

	const texts = useMemo(
		() => rows.map((row) => columns.map((column) => column.text(row))),
		[rows, columns],
	);

	const visible = useMemo(() => {
		let indexes = texts
			.map((_, index) => index)
			.filter((index) => matchesQuery(texts[index], query));
		if (sort) {
			const order = sortIndexes(
				indexes.map((index) => texts[index][sort.column]),
				sort.direction,
			);
			indexes = order.map((position) => indexes[position]);
		}
		return indexes;
	}, [texts, query, sort]);

	const pages = paging ? Math.max(Math.ceil(visible.length / pageSize), 1) : 1;
	const current = Math.min(page, pages - 1);
	const start = paging ? current * pageSize : 0;
	const shown = paging ? visible.slice(start, start + pageSize) : visible;

	const toggleSort = (column: number) => {
		setPage(0);
		setSort((previous) =>
			previous?.column === column
				? { column, direction: previous.direction === "asc" ? "desc" : "asc" }
				: { column, direction: "asc" },
		);
	};

	const info =
		visible.length === 0
			? "Showing 0 to 0 of 0 entries"
			: `Showing ${start + 1} to ${start + shown.length} of ${visible.length} ${visible.length === 1 ? "entry" : "entries"}`;
	const filteredNote =
		visible.length !== rows.length
			? ` (filtered from ${rows.length} total entries)`
			: "";

	return (
		<div className={className}>
			{(paging || searching) && (
				<div className="mb-3 flex flex-wrap items-center justify-between gap-2">
					{paging ? (
						<div className="flex items-center gap-2">
							<div className="relative">
								<select
									id={`${id}-size`}
									aria-label="Entries per page"
									value={pageSize}
									onChange={(event) => {
										setPageSize(Number(event.target.value));
										setPage(0);
									}}
									className="cursor-pointer appearance-none rounded-md border border-line bg-white py-1.5 pr-8 pl-3"
								>
									{PAGE_SIZES.map((size) => (
										<option key={size} value={size}>
											{size}
										</option>
									))}
								</select>
								<ChevronDown
									aria-hidden
									size={16}
									className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
								/>
							</div>
							<label htmlFor={`${id}-size`}>entries per page</label>
						</div>
					) : (
						<span />
					)}
					{searching && (
						<div className="flex items-center gap-2">
							<label htmlFor={`${id}-search`}>Search:</label>
							<input
								id={`${id}-search`}
								type="search"
								value={query}
								onChange={(event) => {
									setQuery(event.target.value);
									setPage(0);
								}}
								className="rounded-md border border-line px-3 py-1.5"
							/>
						</div>
					)}
				</div>
			)}
			<div className="overflow-x-auto">
				<table className="w-full border-collapse text-left align-top">
					{caption && <caption className="sr-only">{caption}</caption>}
					<thead>
						<tr className={cn(!grid && "border-b border-line")}>
							{columns.map((column, index) => {
								const sortable = ordering && column.sortable !== false;
								const direction =
									sort?.column === index ? sort.direction : null;
								return (
									<th
										key={column.header}
										scope="col"
										style={{ width: column.width }}
										aria-sort={
											direction === "asc"
												? "ascending"
												: direction === "desc"
													? "descending"
													: undefined
										}
										className={cn(
											cellPadding,
											"align-top font-bold",
											grid && "border border-line",
										)}
									>
										{sortable ? (
											<button
												type="button"
												onClick={() => toggleSort(index)}
												className="flex w-full cursor-pointer items-center gap-1 text-left font-bold"
											>
												{column.header}
												{sortIcon(direction)}
											</button>
										) : (
											column.header
										)}
									</th>
								);
							})}
						</tr>
					</thead>
					<tbody>
						{shown.length === 0 ? (
							<tr>
								<td
									colSpan={columns.length}
									className="border-b border-line p-2 text-center"
								>
									{rows.length === 0
										? "No data available in table"
										: "No matching records found"}
								</td>
							</tr>
						) : (
							shown.map((rowIndex) => (
								<tr
									key={getRowKey(rows[rowIndex], rowIndex)}
									className={cn(
										grid && "odd:bg-black/5 hover:bg-black/[0.075]",
									)}
								>
									{columns.map((column) => (
										<td
											key={column.header}
											className={cn(
												"border-b border-line align-top",
												cellPadding,
												grid && "border",
												column.className,
											)}
										>
											{column.cell(rows[rowIndex])}
										</td>
									))}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
			{paging && (
				<div className="mt-3 flex flex-wrap items-center justify-between gap-2">
					<div role="status">
						{info}
						{filteredNote}
					</div>
					<Pagination page={current} pages={pages} onChange={setPage} />
				</div>
			)}
		</div>
	);
};
