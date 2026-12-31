import { Link } from "react-router";
import { ROUTES } from "@/shared/constants/routes";

export const NotFoundPage = () => (
	<section>
		<h1>Page not found</h1>
		<p>
			The page you requested does not exist.{" "}
			<Link to={ROUTES.HOME}>Return to the home page</Link>.
		</p>
	</section>
);
