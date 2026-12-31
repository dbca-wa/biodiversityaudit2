import { useEffect } from "react";
import { Outlet, ScrollRestoration, useNavigate } from "react-router";
import { hashToPath } from "@/shared/utils/hashRoute";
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
		<>
			<Header />
			<main>
				<PageContainer className="mt-5 pb-12">
					<Outlet />
				</PageContainer>
			</main>
			<ScrollRestoration />
		</>
	);
};
