import { useQuery } from "@tanstack/react-query";
import { DATA_URLS } from "@/shared/constants/assets";
import type { RegionProperties } from "@/shared/types/region.types";

const fetchIbraRegions = async (): Promise<RegionProperties[]> => {
	const response = await fetch(DATA_URLS.ibraMin);
	if (!response.ok) {
		throw new Error(`Failed to load regions: ${response.status}`);
	}
	return (await response.json()) as RegionProperties[];
};

/** The 55 IBRA subregions, from the compact regions file. */
export const useIbraRegions = () =>
	useQuery({ queryKey: ["ibra-regions"], queryFn: fetchIbraRegions });
