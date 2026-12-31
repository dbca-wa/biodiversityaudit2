import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { cn } from "@/shared/utils/cn";
import { filterOptions, type AutocompleteOption } from "./autocomplete-logic";

interface AutocompleteProps<T> {
	label: string;
	options: AutocompleteOption<T>[];
	value: string;
	onValueChange: (value: string) => void;
	onSelect: (option: AutocompleteOption<T>) => void;
	className?: string;
}

/** Text input with a filtered suggestion list (ARIA combobox with a listbox popup). */
export const Autocomplete = <T,>({
	label,
	options,
	value,
	onValueChange,
	onSelect,
	className,
}: AutocompleteProps<T>) => {
	const id = useId();
	const listId = `${id}-list`;
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState(-1);

	const matches = useMemo(
		() => (open ? filterOptions(options, value) : []),
		[open, options, value],
	);
	const expanded = open && matches.length > 0;

	const choose = (option: AutocompleteOption<T>) => {
		onValueChange(option.value);
		setOpen(false);
		setActive(-1);
		onSelect(option);
	};

	const handleKey = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === "ArrowDown" && matches.length > 0) {
			event.preventDefault();
			setActive((index) => (index + 1) % matches.length);
		} else if (event.key === "ArrowUp" && matches.length > 0) {
			event.preventDefault();
			setActive((index) => (index <= 0 ? matches.length - 1 : index - 1));
		} else if (event.key === "Enter" && expanded && active >= 0) {
			event.preventDefault();
			choose(matches[active]);
		} else if (event.key === "Escape") {
			setOpen(false);
			setActive(-1);
		}
	};

	return (
		<div
			className={cn(
				"relative font-[Trebuchet_MS,Tahoma,Verdana,Arial,sans-serif]",
				className,
			)}
		>
			<label htmlFor={id}>{label}: </label>
			<input
				id={id}
				type="text"
				role="combobox"
				autoComplete="off"
				aria-expanded={expanded}
				aria-controls={listId}
				aria-autocomplete="list"
				aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
				value={value}
				onChange={(event) => {
					onValueChange(event.target.value);
					setOpen(true);
					setActive(-1);
				}}
				onKeyDown={handleKey}
				onBlur={() => setOpen(false)}
				className="w-3/5 rounded border border-line px-1 py-0.5 focus:border-[#0a58ca] focus:outline-2 focus:outline-[#0a58ca]"
			/>
			{expanded && (
				<ul
					id={listId}
					role="listbox"
					aria-label={`${label} suggestions`}
					className="absolute z-20 mt-px max-h-80 w-max max-w-full list-none overflow-auto border border-[#ccc] bg-[#f6f6f6] p-0"
					style={{ marginLeft: "4.2em" }}
				>
					{matches.map((option, index) => (
						<li
							key={`${option.value}-${index}`}
							id={`${id}-opt-${index}`}
							role="option"
							aria-selected={index === active}
							onMouseDown={(event) => {
								event.preventDefault();
								choose(option);
							}}
							onMouseEnter={() => setActive(index)}
							className={cn(
								"cursor-pointer border border-transparent py-[3px] pr-4 pl-[0.4em] text-[#333]",
								index === active &&
									"border-[#fbcb09] bg-[#fdf5ce] font-bold text-[#c77405]",
							)}
						>
							{option.label}
						</li>
					))}
				</ul>
			)}
		</div>
	);
};
