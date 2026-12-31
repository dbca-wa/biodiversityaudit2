import { Link } from "react-router";
import { ButtonLink } from "@/shared/components/ButtonLink";
import { IMAGES } from "@/shared/constants/assets";
import { ROUTES } from "@/shared/constants/routes";

interface HomeCard {
	title: string;
	description: string;
	image: string;
	imageAlt: string;
	to: string;
	linkTitle: string;
}

const CARDS: HomeCard[] = [
	{
		title: "Regional Profiles",
		description:
			"Explore biodiversity characteristics of IBRA subregions of Western Australia.",
		image: IMAGES.scientist,
		imageAlt: "Photo (c) Stephen van Leeuwen",
		to: ROUTES.REGIONS,
		linkTitle: "Jump to section Regional Profiles",
	},
	{
		title: "Biodiversity Assets",
		description:
			"View threats and management options for threatened species or ecological communities in any IBRA subregion.",
		image: IMAGES.numbat,
		imageAlt: "Numbat",
		to: ROUTES.ASSETS,
		linkTitle: "Jump to section Biodiversity Assets",
	},
	{
		title: "Trends and Metrics",
		description: "Explore the status and trends of biodiversity assets.",
		image: IMAGES.hatchling,
		imageAlt:
			"Strategic questions about threats and trends. Image (c) Florian Mayer",
		to: ROUTES.TNM,
		linkTitle: "Jump to section Trends & Metrics",
	},
];

export const HomeCards = () => (
	<div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
		{CARDS.map((card) => (
			<div key={card.title} className="flex flex-col items-center text-center">
				<Link to={card.to} title={card.linkTitle} aria-label={card.title}>
					<img
						src={card.image}
						alt={card.imageAlt}
						className="size-[140px] rounded-full object-cover"
					/>
				</Link>
				<h2 className="mt-0">{card.title}</h2>
				<p className="mb-4">{card.description}</p>
				<ButtonLink to={card.to} title={card.linkTitle} className="mt-auto">
					Explore &raquo;
				</ButtonLink>
			</div>
		))}
	</div>
);
