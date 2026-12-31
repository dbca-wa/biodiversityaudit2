import { regionPdfUrl } from "./regionPdf";

describe("regionPdfUrl", () => {
	it("links to the published profile for a known subregion", () => {
		expect(regionPdfUrl("CAR01")).toMatch(
			/^https:\/\/data\.bio\.wa\.gov\.au\/dataset\/.+car01\.pdf$/,
		);
	});

	it("falls back to the bundled copy for an unknown code", () => {
		expect(regionPdfUrl("XYZ99")).toBe(
			"/data/pdfs/sub-region-profile-reporting-tables-xyz99.pdf",
		);
	});

	it("has no profile for the state-wide view", () => {
		expect(regionPdfUrl("Western Australia")).toBeNull();
	});
});
