import { useEffect } from "react";
import { Outlet, ScrollRestoration, useNavigate } from "react-router";
import { hashToPath } from "@/shared/utils/hashRoute";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageContainer } from "./PageContainer";

export const RootLayout = () => {
	const navigate = useNavigate();

	// Links that use a hash route (/#regions/...) are sent to the path form.
	useEffect(() => {
		const target = hashToPath(window.location.hash);
		if (target) navigate(target, { replace: true });
	}, [navigate]);

	return (
		<div className="flex min-h-screen flex-col">
			<Header />
			<main className="flex-1">
				<PageContainer className="mt-5 pb-12">
					<Outlet />
				</PageContainer>
			</main>
			<Footer />
			<ScrollRestoration />
		</div>
	);
};
