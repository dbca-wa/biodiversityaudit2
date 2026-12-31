export const ROUTES = {
	HOME: "/",
	REGIONS: "/regions",
	ASSETS: "/assets",
	TNM: "/tnm",
	ABOUT: "/about",
} as const;

export const NAV_ITEMS = [
	{ label: "Home", to: ROUTES.HOME },
	{ label: "Regional Profiles", to: ROUTES.REGIONS },
	{ label: "Biodiversity Assets", to: ROUTES.ASSETS },
	{ label: "Trends & Metrics", to: ROUTES.TNM },
	{ label: "About the Audit", to: ROUTES.ABOUT },
] as const;
