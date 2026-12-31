import type { HeaderCell, TnmQuestion } from "../utils/questions";
import {
	countFor,
	rowValues,
	type TnmBuckets,
	type TnmDataset,
} from "../utils/tnm-logic";
import { cn } from "@/shared/utils/cn";

export interface TnmSelection {
	value: string;
	dataset: TnmDataset;
	bucket: string;
}

interface TnmSummaryTableProps {
	question: TnmQuestion;
	buckets: TnmBuckets;
	onSelect: (selection: TnmSelection) => void;
}

const headerClass = (cell: HeaderCell) =>
	cn(
		"border border-line bg-[#f8f9fa] p-1 align-bottom font-bold",
		cell.centre ? "text-center" : "text-left",
	);

/** Counts of assets per category value, for each asset type and measure. */
export const TnmSummaryTable = ({
	question,
	buckets,
	onSelect,
}: TnmSummaryTableProps) => {
	const values = rowValues(buckets, question.rowSources);
	const total = values.length;

	return (
		<>
			<div className="overflow-x-auto">
				<table className="w-full border-collapse align-top">
					<caption className="sr-only">{question.title}</caption>
					<thead>
						{question.headerRows.map((row, rowIndex) => (
							<tr key={rowIndex}>
								{row.map((cell, cellIndex) => (
									<th
										key={`${cell.label}-${cellIndex}`}
										scope="col"
										colSpan={cell.colSpan}
										rowSpan={cell.rowSpan}
										className={headerClass(cell)}
									>
										{cell.label}
									</th>
								))}
							</tr>
						))}
					</thead>
					<tbody>
						{total === 0 ? (
							<tr>
								<td
									colSpan={question.columns.length + 1}
									className="border border-line p-1 text-center"
								>
									No data available in table
								</td>
							</tr>
						) : (
							values.map((value) => (
								<tr key={value}>
									<td className="border border-line p-1">{value}</td>
									{question.columns.map((column) => {
										const count = countFor(buckets, column, value);
										return (
											<td
												key={`${column.dataset}-${column.bucket}`}
												className="border border-line p-1"
											>
												{count > 0 && (
													<button
														type="button"
														title="click to view details."
														aria-label={`${count} ${column.dataset} for ${value}`}
														onClick={() =>
															onSelect({
																value,
																dataset: column.dataset,
																bucket: column.bucket,
															})
														}
														className="cursor-pointer text-link hover:text-link-hover hover:underline"
													>
														{count}
													</button>
												)}
											</td>
										);
									})}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
			<div role="status" className="mt-3">
				{total === 0
					? "Showing 0 to 0 of 0 entries"
					: `Showing 1 to ${total} of ${total} ${total === 1 ? "entry" : "entries"}`}
			</div>
		</>
	);
};
