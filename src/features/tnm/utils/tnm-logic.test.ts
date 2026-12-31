import {
	collectBuckets,
	countFor,
	rowValues,
	type TnmBuckets,
} from "./tnm-logic";

const records = [
	{ NAMESCIEN: "A a", NAMECOMMON: "Alpha", POP: "Static", MAT: "N/A" },
	{ NAMESCIEN: "A a", NAMECOMMON: "Alpha", POP: "Static", MAT: "Unknown" },
	{ NAMESCIEN: "B b", NAMECOMMON: "Beta", POP: "Static", MAT: "" },
	{ NAMESCIEN: "C c", NAMECOMMON: "Gamma", POP: "  ", MAT: "Unknown" },
];

describe("collectBuckets", () => {
	const result = collectBuckets(records, "species", [
		{ bucket: "population", fields: ["POP"] },
		{ bucket: "mature", fields: ["MAT"] },
	]);

	it("counts each asset once per value", () => {
		expect(result.population.get("Static")).toEqual([
			{ id: "A a", name: "Alpha" },
			{ id: "B b", name: "Beta" },
		]);
	});

	it("ignores blank and N/A values", () => {
		expect([...result.population.keys()]).toEqual(["Static"]);
		expect([...result.mature.keys()]).toEqual(["Unknown"]);
	});

	it("merges several fields into one bucket", () => {
		const merged = collectBuckets(
			[{ COMMUNITYID: "1", COMMUNITYNAME: "X", E: "Yes", D: "Yes" }],
			"communities",
			[{ bucket: "management", fields: ["E", "D"] }],
		);
		expect(merged.management.get("Yes")).toHaveLength(1);
	});
});

describe("rowValues and countFor", () => {
	const buckets: TnmBuckets = {
		fauna: {
			population: new Map([["Static", [{ id: "1", name: "" }]]]),
		},
		flora: { population: new Map([["Unknown", []]]) },
		communities: {},
		wetlands: {},
	};

	it("lists values in first-seen order", () => {
		expect(
			rowValues(buckets, [
				{ dataset: "fauna", bucket: "population" },
				{ dataset: "flora", bucket: "population" },
				{ dataset: "communities", bucket: "occurrence" },
			]),
		).toEqual(["Static", "Unknown"]);
	});

	it("counts zero when the value or bucket is missing", () => {
		expect(
			countFor(buckets, { dataset: "fauna", bucket: "population" }, "Static"),
		).toBe(1);
		expect(
			countFor(buckets, { dataset: "fauna", bucket: "population" }, "Nope"),
		).toBe(0);
		expect(
			countFor(buckets, { dataset: "wetlands", bucket: "x" }, "Static"),
		).toBe(0);
	});
});
