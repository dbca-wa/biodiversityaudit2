import { useCallback, useEffect, useRef, useState } from "react";
import { useIbraRegions } from "@/shared/services/data/useIbraRegions";
import type { SummaryDatasetName } from "@/shared/services/data/groupRecords";
import {
	STATE_REGION,
	type RegionProperties,
} from "@/shared/types/region.types";
import { RegionMap } from "./RegionMap";
import { RegionProfile } from "./RegionProfile";

interface RegionsViewProps {
	/** Asset type from the URL: species, fauna, flora or community. */
	type?: string;
	/** Subregion code from the URL. */
	id?: string;
}

const tabForType = (type?: string): SummaryDatasetName => {
	if (type === "flora") return "flora";
	if (type === "community" || type === "communities") return "communities";
	return "fauna";
};

/** Intro text and subregion map, with the profile of the selected subregion below. */
export const RegionsView = ({ type, id }: RegionsViewProps) => {
	const { data: regions } = useIbraRegions();
	const [picked, setPicked] = useState<RegionProperties | null>(null);
	const profileRef = useRef<HTMLDivElement>(null);

	let region: RegionProperties | null = picked;
	if (!region && id) {
		region =
			id === STATE_REGION.SUB_CODE
				? STATE_REGION
				: (regions?.find((item) => item.SUB_CODE === id) ?? {
						REG_NAME: id,
						SUB_CODE: id,
					});
	}

	const handleSelect = useCallback((selected: RegionProperties) => {
		setPicked(selected);
	}, []);

	useEffect(() => {
		if (picked) profileRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [picked]);

	return (
		<>
			<div className="-mx-3 flex flex-wrap">
				<div className="w-full px-3 md:w-7/12">
					<h2 className="!leading-none font-light tracking-[-1px]">
						Subregional profiles
					</h2>
					<p className="text-xl font-light">
						Explore the biodiversity status of terrestrial bioregions.
					</p>
					<p>
						Terrestrial biodiversity assets are summarised by IBRA subregions
						and state-wide level.
					</p>
					<p>
						Click any subregion or the <b>Western Australia</b> link to
						interactively explore the status, condition, trends and metrics of
						threatened species and threatened and priority communities
					</p>
				</div>
				<div className="w-full px-3 md:w-5/12">
					<RegionMap onSelect={handleSelect} />
				</div>
			</div>
			<div ref={profileRef} className="mt-4">
				{region && (
					<RegionProfile
						key={region.SUB_CODE}
						region={region}
						initialTab={tabForType(type)}
					/>
				)}
			</div>
		</>
	);
};
