/** Properties of an IBRA subregion, as published in the boundary data. */
export interface RegionProperties {
	SUB_CODE: string;
	SUB_NAME?: string;
	REG_CODE?: string;
	REG_NAME: string;
}

export const STATE_REGION: RegionProperties = {
	SUB_CODE: "Western Australia",
	REG_NAME: "State Level",
};

export type RegionTab = "fauna" | "flora" | "communities";
