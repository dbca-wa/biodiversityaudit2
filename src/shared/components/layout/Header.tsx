import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/utils/cn";
import { PageContainer } from "./PageContainer";

const linkClass = ({ isActive }: { isActive: boolean }) =>
	cn(
		"block px-2 py-2 no-underline transition-colors",
		isActive
			? "!text-white"
			: "!text-white/55 hover:!text-white/75 focus-visible:!text-white/75",
	);

export const Header = () => {
	const [open, setOpen] = useState(false);

	return (
		<header>
			<nav
				aria-label="Main"
				className="bg-[var(--app-bar-bg,#212529)] py-2 text-white"
			>
				<PageContainer className="flex flex-wrap items-center justify-between">
					<Link
						to={ROUTES.HOME}
						className="mr-4 py-1 text-xl !text-white no-underline"
					>
						WA Biodiversity Audit II
					</Link>
					<button
						type="button"
						aria-expanded={open}
						aria-controls="main-menu"
						aria-label="Toggle navigation"
						onClick={() => setOpen((value) => !value)}
						className="cursor-pointer rounded border border-white/10 px-3 py-1 text-white/55 lg:hidden"
					>
						{open ? <X size={30} /> : <Menu size={30} />}
					</button>
					<div
						id="main-menu"
						className={cn(
							"w-full basis-full lg:ml-auto lg:flex lg:w-auto lg:basis-auto",
							open ? "block" : "hidden",
						)}
					>
						<ul className="m-0 flex list-none flex-col p-0 lg:flex-row">
							{NAV_ITEMS.map((item) => (
								<li key={item.to}>
									<NavLink
										to={item.to}
										end={item.to === ROUTES.HOME}
										className={linkClass}
										onClick={() => setOpen(false)}
									>
										{item.label}
									</NavLink>
								</li>
							))}
						</ul>
					</div>
				</PageContainer>
			</nav>
		</header>
	);
};
