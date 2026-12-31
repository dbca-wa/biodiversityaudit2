/**
 * Converts a hash route in a URL (for example
 * `#regions/subregion/CAR01`, as used by older links) into the equivalent
 * path. Returns null when the
 * hash is empty or is not a route.
 */
export const hashToPath = (hash: string): string | null => {
	const cleaned = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
	if (!cleaned) return null;
	const [first] = cleaned.split("/");
	if (!["regions", "assets", "tnm", "about"].includes(first)) return null;
	return `/${cleaned}`;
};
