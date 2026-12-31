import { matchesQuery, pageButtons, sortIndexes } from "./table-logic";

describe("matchesQuery", () => {
	it("matches everything for an empty query", () => {
		expect(matchesQuery(["a"], "  ")).toBe(true);
	});

	it("requires every word in any order, ignoring case", () => {
		expect(matchesQuery(["Red Knot", "coastal wetlands"], "wetlands red")).toBe(
			true,
		);
		expect(matchesQuery(["Red Knot"], "red owl")).toBe(false);
	});
});

describe("sortIndexes", () => {
	it("sorts strings case-insensitively with ties in index order", () => {
		expect(sortIndexes(["b", "A", "a"], "asc")).toEqual([1, 2, 0]);
		expect(sortIndexes(["b", "A", "a"], "desc")).toEqual([0, 2, 1]);
	});

	it("sorts numeric columns numerically", () => {
		expect(sortIndexes(["10", "9", "100"], "asc")).toEqual([1, 0, 2]);
	});

	it("puts blanks first in a numeric column", () => {
		expect(sortIndexes(["3", "", "1"], "asc")).toEqual([1, 2, 0]);
	});
});

describe("pageButtons", () => {
	it("lists every page when there are few", () => {
		expect(pageButtons(0, 3)).toEqual([0, 1, 2]);
	});

	it("collapses the tail near the start", () => {
		expect(pageButtons(0, 20)).toEqual([0, 1, 2, 3, 4, "ellipsis", 19]);
	});

	it("collapses the head near the end", () => {
		expect(pageButtons(19, 20)).toEqual([0, "ellipsis", 15, 16, 17, 18, 19]);
	});

	it("collapses both sides in the middle", () => {
		expect(pageButtons(10, 20)).toEqual([
			0,
			"ellipsis",
			9,
			10,
			11,
			"ellipsis",
			19,
		]);
	});
});
