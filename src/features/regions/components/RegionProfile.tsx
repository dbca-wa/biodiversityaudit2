import { useMemo, useState } from "react";
import { AssetSummaryTable } from "@/shared/components/asset-table/AssetSummaryTable";
import { Tabs, type TabDefinition } from "@/shared/components/tabs/Tabs";
import { panelId, tabId } from "@/shared/components/tabs/tab-ids";
import { IMAGES } from "@/shared/constants/assets";
import { useDataset } from "@/shared/services/data/useDataset";
import {
	groupByAssetInRegion,
	type SummaryDatasetName,
} from "@/shared/services/data/groupRecords";
import type { RegionProperties } from "@/shared/types/region.types";
import { regionPdfUrl } from "../utils/regionPdf";

const TABS: TabDefinition[] = [
	{ id: "fauna", label: "Fauna" },
	{ id: "flora", label: "Flora" },
	{ id: "communities", label: "Communities" },
];

const ID_PREFIX = "region";

interface RegionProfileProps {
	region: RegionProperties;
	initialTab: SummaryDatasetName;
}

const RegionTabPanel = ({
	dataset,
	regionCode,
	active,
}: {
	dataset: SummaryDatasetName;
	regionCode: string;
	active: boolean;
}) => {
	const { data, isPending, isError } = useDataset(dataset);
	const groups = useMemo(
		() =>
			data ? groupByAssetInRegion(data.records, dataset, regionCode) : null,
		[data, dataset, regionCode],
	);

	return (
		<div
			role="tabpanel"
			id={panelId(ID_PREFIX, dataset)}
			aria-labelledby={tabId(ID_PREFIX, dataset)}
			hidden={!active}
			className="pt-5"
		>
			{isError && <p role="alert">The data could not be loaded.</p>}
			{isPending && <p>Loading…</p>}
			{data && groups && (
				<AssetSummaryTable
					dataset={dataset}
					mode="asset"
					groups={groups}
					fields={data.fields}
				/>
			)}
		</div>
	);
};

/** Heading, spatial profile link and fauna, flora and community tabs for one region. */
export const RegionProfile = ({ region, initialTab }: RegionProfileProps) => {
	const [tab, setTab] = useState<SummaryDatasetName>(initialTab);
	const pdfUrl = regionPdfUrl(region.SUB_CODE);

	return (
		<section aria-label={`Profile for ${region.SUB_CODE}`}>
			<div className="-mx-3 flex flex-wrap">
				<h3 className="w-full px-3 md:w-8/12">
					{region.REG_NAME}: {region.SUB_CODE}
				</h3>
				{pdfUrl && (
					<h3 className="w-full px-3 md:w-4/12">
						<a
							href={pdfUrl}
							target="_blank"
							rel="noreferrer"
							title="Click to display a regional profile"
						>
							Spatial Profile{" "}
							<img src={IMAGES.pdfIcon} alt="PDF" className="inline" />
						</a>
					</h3>
				)}
			</div>
			<Tabs
				tabs={TABS}
				active={tab}
				onChange={(id) => setTab(id as SummaryDatasetName)}
				idPrefix={ID_PREFIX}
				label="Asset types"
			/>
			{TABS.map(({ id }) => (
				<RegionTabPanel
					key={`${region.SUB_CODE}-${id}`}
					dataset={id as SummaryDatasetName}
					regionCode={region.SUB_CODE}
					active={tab === id}
				/>
			))}
		</section>
	);
};
