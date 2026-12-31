import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { panelId, tabId } from "./tab-ids";

export interface TabDefinition {
	id: string;
	label: ReactNode;
}

interface TabsProps {
	tabs: TabDefinition[];
	active: string;
	onChange: (id: string) => void;
	/** Prefix shared with the panels' `id` and `aria-labelledby` attributes. */
	idPrefix: string;
	label: string;
}

/** Full-width tab bar. The caller renders the matching `role="tabpanel"` elements. */
export const Tabs = ({
	tabs,
	active,
	onChange,
	idPrefix,
	label,
}: TabsProps) => {
	const buttons = useRef<(HTMLButtonElement | null)[]>([]);

	const handleKey = (event: KeyboardEvent, index: number) => {
		const step =
			event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
		if (!step) return;
		event.preventDefault();
		const next = (index + step + tabs.length) % tabs.length;
		buttons.current[next]?.focus();
		onChange(tabs[next].id);
	};

	return (
		<div
			role="tablist"
			aria-label={label}
			className="mb-0 flex border-b border-line"
		>
			{tabs.map((tab, index) => {
				const selected = tab.id === active;
				return (
					<button
						key={tab.id}
						ref={(element) => {
							buttons.current[index] = element;
						}}
						type="button"
						role="tab"
						id={tabId(idPrefix, tab.id)}
						aria-selected={selected}
						aria-controls={panelId(idPrefix, tab.id)}
						tabIndex={selected ? 0 : -1}
						onClick={() => onChange(tab.id)}
						onKeyDown={(event) => handleKey(event, index)}
						className={cn(
							"-mb-px flex-auto cursor-pointer rounded-t-md border px-4 py-2 text-center",
							selected
								? "border-line border-b-white bg-white text-[#495057]"
								: "border-transparent text-link hover:border-[#e9ecef] hover:text-link-hover",
						)}
					>
						{tab.label}
					</button>
				);
			})}
		</div>
	);
};
