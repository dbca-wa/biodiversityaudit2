import { IMAGES } from "@/shared/constants/assets";

export const HomeHero = () => (
	<section
		aria-labelledby="home-title"
		className="relative mb-[60px] h-[250px] overflow-hidden bg-[#777]"
	>
		<img
			src={IMAGES.littleSandyDesert}
			alt="Little Sandy Desert, photo (c) Paul Sheridan, pewtrusts.org"
			className="absolute top-0 left-0 h-[250px] w-full min-w-full opacity-20"
		/>
		<div className="absolute inset-x-[15%] bottom-5 py-5 text-center text-white [text-shadow:1px_1px_#000]">
			<h1 id="home-title">Biodiversity Audit II</h1>
			<p className="mb-2 max-[369px]:hidden text-[length:calc(1.3rem+0.6vw)] leading-[1.2] font-medium xl:text-[1.75rem]">
				a snapshot of biodiversity knowledge, conservation priorities, research
				needs, management options
			</p>
		</div>
	</section>
);
