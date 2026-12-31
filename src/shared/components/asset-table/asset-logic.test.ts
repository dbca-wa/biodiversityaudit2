import {
	buildManagementRows,
	buildTrendTable,
	countThreats,
	firstValue,
	recordsWithThreats,
} from "./asset-logic";

const records = [
	{ A: "", B: "x", PASTPRESSURES_CAT: "Fire", FUTURETHREATS_CAT: "" },
	{ A: "first", B: "y", PASTPRESSURES_CAT: "Weeds", FUTURETHREATS_CAT: "Dams" },
];

describe("firstValue", () => {
	it("skips blank values", () => {
		expect(firstValue(records, "A")).toBe("first");
		expect(firstValue(records, "MISSING")).toBe("");
	});
});

describe("countThreats", () => {
	it("counts records with a listed pressure or threat", () => {
		expect(countThreats(records)).toEqual({ past: 2, future: 1 });
		expect(countThreats([])).toEqual({ past: 0, future: 0 });
	});
});

describe("recordsWithThreats", () => {
	it("keeps records with any threat field filled", () => {
		expect(
			recordsWithThreats([{ PASTPRESSURES_CAT: " " }, ...records]),
		).toEqual(records);
	});
});

describe("buildTrendTable", () => {
	it("builds species rows in the published order", () => {
		const table = buildTrendTable("species", [{ KNOWNPOPS_TRANS: "3" }]);
		expect(table.rows.map((row) => row.type)).toEqual([
			"ESU",
			"Pop",
			"# Ind",
			"EOO",
			"AOO",
		]);
		expect(table.rows[1].cells[1]).toBe("3");
		expect(table.rows.every((row) => row.cells.length === 4)).toBe(true);
	});

	it("builds community rows matching the header count", () => {
		const table = buildTrendTable("community", []);
		expect(table.rows.map((row) => row.type)).toEqual([
			"Occurrence",
			"EOO",
			"AOO",
			"Abiotic",
			"Biotic",
		]);
		expect(
			table.rows.every((row) => row.cells.length === table.headers.length - 1),
		).toBe(true);
	});
});

describe("buildManagementRows", () => {
	it("collects categories and strategies per type", () => {
		const rows = buildManagementRows([
			{ MANREQ_RESEARCH_CAT: "SC", MANREQ_RESEARCH_SPECIFY: "Survey" },
		]);
		expect(rows).toHaveLength(6);
		expect(rows[0]).toEqual({
			type: "Research",
			categories: ["SC"],
			strategies: ["Survey"],
		});
	});
});
