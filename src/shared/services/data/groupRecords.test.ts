import { groupByAssetInRegion, groupByRegionForAsset } from "./groupRecords";

const records = [
	{ SCALE: "CAR01", NAMESCIEN: "A a" },
	{ SCALE: "CAR02", NAMESCIEN: "A a" },
	{ SCALE: "CAR01", NAMESCIEN: "B b" },
	{ SCALE: "CAR01", NAMESCIEN: "A a" },
];

describe("groupByAssetInRegion", () => {
	it("keeps only the region and groups by species", () => {
		const groups = groupByAssetInRegion(records, "fauna", "CAR01");
		expect([...groups.keys()]).toEqual(["A a", "B b"]);
		expect(groups.get("A a")).toHaveLength(2);
	});

	it("groups communities by their id", () => {
		const groups = groupByAssetInRegion(
			[{ SCALE: "X", COMMUNITYID: "7" }],
			"communities",
			"X",
		);
		expect([...groups.keys()]).toEqual(["7"]);
	});
});

describe("groupByRegionForAsset", () => {
	it("groups an asset's records by scale", () => {
		const groups = groupByRegionForAsset(records, "flora", "A a");
		expect([...groups.keys()]).toEqual(["CAR01", "CAR02"]);
		expect(groups.get("CAR01")).toHaveLength(2);
	});
});
