import { useMemo, useState } from "react";
import { Autocomplete } from "@/shared/components/autocomplete/Autocomplete";
import type { AutocompleteOption } from "@/shared/components/autocomplete/autocomplete-logic";
import type { DataRecord } from "@/shared/services/data/dataset";
import { useDataset } from "@/shared/services/data/useDataset";
import { useIbraRegions } from "@/shared/services/data/useIbraRegions";
import { STATE_REGION } from "@/shared/types/region.types";
import type { TnmQuestion } from "../utils/questions";
import { collectBuckets, type TnmBuckets } from "../utils/tnm-logic";
import { TnmDetails } from "./TnmDetails";
import { TnmSummaryTable, type TnmSelection } from "./TnmSummaryTable";

const emptyBuckets = (question: TnmQuestion): TnmBuckets => ({
	flora: {},
	fauna: {},
	communities: {},
	wetlands: Object.fromEntries(
		question.columns
			.filter((column) => column.dataset === "wetlands")
			.map((column) => [column.bucket, new Map()]),
	),
});

interface TnmQuestionPanelProps {
	question: TnmQuestion;
}

/** One question: subregion search, then the summary counts and their details. */
export const TnmQuestionPanel = ({ question }: TnmQuestionPanelProps) => {
	const [text, setText] = useState("");
	const [region, setRegion] = useState<string | null>(null);
	const [selection, setSelection] = useState<TnmSelection | null>(null);

	const { data: regions } = useIbraRegions();
	const fauna = useDataset("fauna").data;
	const flora = useDataset("flora").data;
	const communities = useDataset("communities").data;

	const options = useMemo<AutocompleteOption[]>(
		() =>
			[...(regions ?? []), STATE_REGION].map((item) => ({
				value: item.SUB_CODE,
				label: `${item.SUB_CODE} (${item.SUB_CODE === STATE_REGION.SUB_CODE ? item.SUB_CODE : item.REG_NAME})`,
			})),
		[regions],
	);

	const buckets = useMemo<TnmBuckets | null>(() => {
		if (!region || !fauna || !flora || !communities) return null;
		const inRegion = (records: DataRecord[]) =>
			records.filter((record) => record.SCALE === region);
		return {
			...emptyBuckets(question),
			fauna: collectBuckets(
				inRegion(fauna.records),
				"species",
				question.speciesBuckets,
			),
			flora: collectBuckets(
				inRegion(flora.records),
				"species",
				question.speciesBuckets,
			),
			communities: collectBuckets(
				inRegion(communities.records),
				"communities",
				question.communityBuckets,
			),
		};
	}, [region, fauna, flora, communities, question]);

	const assets = selection
		? buckets?.[selection.dataset][selection.bucket]?.get(selection.value)
		: undefined;

	return (
		<div>
			{question.description && (
				<div className="mb-4">{question.description}</div>
			)}
			<div className="mt-[30px] md:w-8/12">
				<span className="text-[0.875em]">
					Select a subregion by starting to type in the box below.
				</span>
				<Autocomplete
					label="Subregion"
					options={options}
					value={text}
					onValueChange={setText}
					onSelect={(option) => {
						setRegion(option.value);
						setSelection(null);
					}}
				/>
			</div>
			{buckets && (
				<div className="my-[10px]">
					<TnmSummaryTable
						question={question}
						buckets={buckets}
						onSelect={setSelection}
					/>
				</div>
			)}
			{selection && assets && (
				<TnmDetails
					key={`${selection.dataset}-${selection.bucket}-${selection.value}`}
					value={selection.value}
					dataset={selection.dataset}
					assets={assets}
				/>
			)}
		</div>
	);
};
