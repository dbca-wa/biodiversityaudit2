import { REGION_PDF_PATHS } from "./regionPdfPaths";

const PORTAL = "https://data.bio.wa.gov.au/dataset";

/**
 * Link to a subregion's spatial profile PDF: the published copy where one
 * exists, otherwise the copy shipped with the site. The state-wide view has no
 * profile.
 */
export const regionPdfUrl = (code: string): string | null => {
	if (code === "Western Australia") return null;
	const published = REGION_PDF_PATHS[code];
	if (published) return `${PORTAL}/${published}`;
	return `/data/pdfs/sub-region-profile-reporting-tables-${code.toLowerCase()}.pdf`;
};
