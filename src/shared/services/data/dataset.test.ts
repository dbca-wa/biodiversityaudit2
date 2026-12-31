import { groupBy, notEmpty, parseDataset } from "./dataset";

describe("parseDataset", () => {
	const csv = 'SCALE,NAME\nScale,Scientific name\nCAR01,"Acme, one"\nCAR02,\n';

	it("reads ids from row one and labels from row two", () => {
		const { fields } = parseDataset(csv);
		expect(fields).toEqual([
			{ id: "SCALE", label: "Scale" },
			{ id: "NAME", label: "Scientific name" },
		]);
	});

	it("builds records from the remaining rows", () => {
		const { records } = parseDataset(csv);
		expect(records).toEqual([
			{ SCALE: "CAR01", NAME: "Acme, one" },
			{ SCALE: "CAR02", NAME: "" },
		]);
	});

	it("ignores a byte order mark", () => {
		expect(parseDataset("\uFEFFA\nLabel\n1").fields[0].id).toBe("A");
	});
});

describe("notEmpty", () => {
	it("rejects blank values", () => {
		expect(notEmpty("")).toBe(false);
		expect(notEmpty("  ")).toBe(false);
		expect(notEmpty(null)).toBe(false);
		expect(notEmpty("x")).toBe(true);
	});
});

describe("groupBy", () => {
	it("keeps first-seen order", () => {
		const groups = groupBy(["b1", "a1", "b2"], (item) => item[0]);
		expect([...groups.keys()]).toEqual(["b", "a"]);
		expect(groups.get("b")).toEqual(["b1", "b2"]);
	});
});
