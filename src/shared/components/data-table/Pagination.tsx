import { cn } from "@/shared/utils/cn";
import { pageButtons } from "./table-logic";

interface PaginationProps {
	page: number;
	pages: number;
	onChange: (page: number) => void;
}

const base =
	"-ml-px flex min-w-[2.5rem] items-center justify-center border border-line px-3 py-1.5 text-link";

interface PagerButtonProps {
	label: string;
	text: string;
	disabled?: boolean;
	active?: boolean;
	rounded?: "left" | "right";
	onClick: () => void;
}

const PagerButton = ({
	label,
	text,
	disabled,
	active,
	rounded,
	onClick,
}: PagerButtonProps) => (
	<li>
		<button
			type="button"
			aria-label={label}
			aria-current={active ? "page" : undefined}
			disabled={disabled}
			onClick={onClick}
			className={cn(
				base,
				"h-full cursor-pointer",
				rounded === "left" && "rounded-l-md",
				rounded === "right" && "rounded-r-md",
				active && "z-[1] border-link bg-link !text-white",
				disabled && "cursor-default bg-[#e9ecef] !text-muted",
				!active && !disabled && "hover:bg-[#e9ecef]",
			)}
		>
			{text}
		</button>
	</li>
);

export const Pagination = ({ page, pages, onChange }: PaginationProps) => {
	const last = Math.max(pages - 1, 0);
	return (
		<nav aria-label="Table pages">
			<ul className="m-0 flex list-none flex-wrap p-0">
				<PagerButton
					label="First page"
					text="«"
					rounded="left"
					disabled={page === 0}
					onClick={() => onChange(0)}
				/>
				<PagerButton
					label="Previous page"
					text="‹"
					disabled={page === 0}
					onClick={() => onChange(page - 1)}
				/>
				{pageButtons(page, pages).map((button, index) =>
					button === "ellipsis" ? (
						<li key={`gap-${index}`}>
							<span
								className={cn(
									base,
									"h-full cursor-default bg-white !text-muted",
								)}
							>
								…
							</span>
						</li>
					) : (
						<PagerButton
							key={button}
							label={`Page ${button + 1}`}
							text={String(button + 1)}
							active={button === page}
							onClick={() => onChange(button)}
						/>
					),
				)}
				<PagerButton
					label="Next page"
					text="›"
					disabled={page >= last}
					onClick={() => onChange(page + 1)}
				/>
				<PagerButton
					label="Last page"
					text="»"
					rounded="right"
					disabled={page >= last}
					onClick={() => onChange(last)}
				/>
			</ul>
		</nav>
	);
};
