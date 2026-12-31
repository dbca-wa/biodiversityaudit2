import { filterOptions } from "./autocomplete-logic";

const options = [
	{ value: "Aprasia rostrata", label: "Aprasia rostrata (Worm-lizard)" },
	{ value: "Bamazomus", label: "Bamazomus (Cape Range)" },
];

describe("filterOptions", () => {
	it("matches nothing for an empty term", () => {
		expect(filterOptions(options, "")).toEqual([]);
	});

	it("matches the label anywhere, ignoring case", () => {
		expect(filterOptions(options, "worm")).toEqual([options[0]]);
		expect(filterOptions(options, "RANGE")).toEqual([options[1]]);
	});
});
