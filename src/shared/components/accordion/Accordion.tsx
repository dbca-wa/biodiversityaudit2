import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/shared/utils/cn";

export interface AccordionItem {
	id: string;
	title: string;
	content: ReactNode;
}

interface AccordionProps {
	items: AccordionItem[];
	/** Prefix for element ids, unique on the page. */
	idPrefix: string;
}

/** List of collapsible panels where at most one is open at a time. */
export const Accordion = ({ items, idPrefix }: AccordionProps) => {
	const [openId, setOpenId] = useState<string | null>(null);

	return (
		<div className="rounded-md border border-black/[0.125]">
			{items.map((item, index) => {
				const open = item.id === openId;
				const headingId = `${idPrefix}-${item.id}-heading`;
				const panelId = `${idPrefix}-${item.id}-panel`;
				return (
					<div
						key={item.id}
						className={cn(index > 0 && "border-t border-black/[0.125]")}
					>
						<h2 id={headingId} className="m-0 text-base">
							<button
								type="button"
								aria-expanded={open}
								aria-controls={panelId}
								onClick={() => setOpenId(open ? null : item.id)}
								className={cn(
									"flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left text-base font-bold",
									index === 0 && "rounded-t-md",
									index === items.length - 1 && !open && "rounded-b-md",
									open
										? "bg-[#cfe2ff] text-[#052c65] shadow-[inset_0_-1px_0_rgba(0,0,0,0.125)]"
										: "bg-white text-ink",
								)}
							>
								{item.title}
								{open ? (
									<ChevronUp aria-hidden size={20} />
								) : (
									<ChevronDown aria-hidden size={20} />
								)}
							</button>
						</h2>
						<div
							id={panelId}
							role="region"
							aria-labelledby={headingId}
							hidden={!open}
							className="px-5 py-4"
						>
							{open && item.content}
						</div>
					</div>
				);
			})}
		</div>
	);
};
