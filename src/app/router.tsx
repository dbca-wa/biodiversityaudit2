import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/shared/components/layout/RootLayout";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

// The data heavy pages load on demand so the home page stays small. The map
// library is only fetched with the regions page.
export const router = createBrowserRouter([
	{
		path: "/",
		Component: RootLayout,
		children: [
			{ index: true, Component: HomePage },
			{
				path: "regions/:type?/:id?",
				lazy: async () => ({
					Component: (await import("@/pages/RegionsPage")).RegionsPage,
				}),
			},
			{
				path: "assets/:type?/:id?",
				lazy: async () => ({
					Component: (await import("@/pages/AssetsPage")).AssetsPage,
				}),
			},
			{
				path: "tnm",
				lazy: async () => ({
					Component: (await import("@/pages/TnmPage")).TnmPage,
				}),
			},
			{ path: "about", Component: AboutPage },
			{ path: "*", Component: NotFoundPage },
		],
	},
]);
