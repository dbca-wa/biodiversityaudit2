import { useMemo, useState } from "react";
import { Tabs, type TabDefinition } from "@/shared/components/tabs/Tabs";
import { panelId, tabId } from "@/shared/components/tabs/tab-ids";
import { useDataset } from "@/shared/services/data/useDataset";
import { buildAssetOptions } from "../utils/asset-options";
import { AssetSearch } from "./AssetSearch";

type AssetTab = "species" | "community";

const TABS: TabDefinition[] = [
	{ id: "species", label: <h4>Species</h4> },
	{ id: "community", label: <h4>Communities</h4> },
];

const ID_PREFIX = "assets";

interface AssetsViewProps {
	/** Asset type from the URL: species, fauna, flora or community. */
	type?: string;
	/** Species name or community identifier from the URL. */
	id?: string;
}

const tabForType = (type?: string): AssetTab =>
	type === "community" ? "community" : "species";

/** Species and community search, each showing where the chosen asset occurs. */
export const AssetsView = ({ type, id }: AssetsViewProps) => {
	const [tab, setTab] = useState<AssetTab>(tabForType(type));
	// Selecting a tab, including the current one, clears its search and results.
	const [resets, setResets] = useState(0);

	const fauna = useDataset("fauna").data;
	const flora = useDataset("flora").data;
	const communities = useDataset("communities").data;

	const speciesOptions = useMemo(
		() => [
			...(fauna ? buildAssetOptions(fauna.records, "fauna") : []),
			...(flora ? buildAssetOptions(flora.records, "flora") : []),
		],
		[fauna, flora],
	);
	const communityOptions = useMemo(
		() =>
			communities ? buildAssetOptions(communities.records, "communities") : [],
		[communities],
	);

	// Only the tab named in the URL preselects an asset.
	const linkedId = tabForType(type) === tab ? id : undefined;

	return (
		<>
			<h2 className="!leading-none font-light tracking-[-1px]">
				Biodiversity Assets
			</h2>
			<h4>Select the type of biodiversity asset you want to search for: </h4>
			<div className="-mx-3">
				<Tabs
					tabs={TABS}
					active={tab}
					onChange={(next) => {
						setTab(next as AssetTab);
						setResets((count) => count + 1);
					}}
					idPrefix={ID_PREFIX}
					label="Asset types"
				/>
				{TABS.map(({ id: tabKey }) => (
					<div
						key={tabKey}
						role="tabpanel"
						id={panelId(ID_PREFIX, tabKey)}
						aria-labelledby={tabId(ID_PREFIX, tabKey)}
						hidden={tab !== tabKey}
						className="px-3"
					>
						{tab === tabKey &&
							(tabKey === "species" ? (
								<AssetSearch
									key={`species-${resets}`}
									noun="species"
									label="Species"
									options={speciesOptions}
									initialId={linkedId}
									headingFor={(option) => option.label}
								/>
							) : (
								<AssetSearch
									key={`community-${resets}`}
									noun="community"
									label="Community"
									options={communityOptions}
									initialId={linkedId}
									headingFor={(option) => option.value}
								/>
							))}
					</div>
				))}
			</div>
		</>
	);
};
