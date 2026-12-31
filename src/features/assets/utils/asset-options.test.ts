import { buildAssetOptions, findInitialOption } from "./asset-options";

const species = [
	{ NAMESCIEN: "Aprasia rostrata", NAMECOMMON: "Worm-lizard", SCALE: "A" },
	{ NAMESCIEN: "Aprasia rostrata", NAMECOMMON: "Worm-lizard", SCALE: "B" },
	{ NAMESCIEN: "Bettongia", NAMECOMMON: "", SCALE: "A" },
];

describe("buildAssetOptions", () => {
	it("creates one option per species with the common name in the label", () => {
		const options = buildAssetOptions(species, "fauna");
		expect(options.map((o) => o.label)).toEqual([
			"Aprasia rostrata (Worm-lizard)",
			"Bettongia",
		]);
		expect(options[0].meta?.dataset).toBe("fauna");
	});

	it("uses the community id and name", () => {
		const [option] = buildAssetOptions(
			[{ COMMUNITYID: "12", COMMUNITYNAME: "Thicket" }],
			"communities",
		);
		expect(option).toMatchObject({ value: "12", label: "12 (Thicket)" });
	});
});

describe("findInitialOption", () => {
	const options = buildAssetOptions(species, "fauna");

	it("prefers an exact identifier", () => {
		expect(findInitialOption(options, "bettongia")?.value).toBe("Bettongia");
	});

	it("falls back to a partial label match", () => {
		expect(findInitialOption(options, "worm")?.value).toBe("Aprasia rostrata");
		expect(findInitialOption(options, "zzz")).toBeUndefined();
	});
});
