import { hashToPath } from "./hashRoute";

describe("hashToPath", () => {
	it("returns null for empty or unknown hashes", () => {
		expect(hashToPath("")).toBeNull();
		expect(hashToPath("#")).toBeNull();
		expect(hashToPath("#unknown/1")).toBeNull();
	});

	it("maps top level routes", () => {
		expect(hashToPath("#about")).toBe("/about");
		expect(hashToPath("#tnm")).toBe("/tnm");
	});

	it("keeps type and id segments", () => {
		expect(hashToPath("#regions/subregion/CAR01")).toBe(
			"/regions/subregion/CAR01",
		);
		expect(hashToPath("#/assets/species/12/")).toBe("/assets/species/12");
	});
});
