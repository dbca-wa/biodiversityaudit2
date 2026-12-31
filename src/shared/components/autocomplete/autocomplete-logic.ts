export interface AutocompleteOption<T = undefined> {
	/** Text placed in the input when the option is chosen. */
	value: string;
	/** Text shown in the suggestion list. */
	label: string;
	meta?: T;
}

/** Options whose label contains the term, ignoring case. An empty term matches nothing. */
export const filterOptions = <T>(
	options: AutocompleteOption<T>[],
	term: string,
): AutocompleteOption<T>[] => {
	if (term.length === 0) return [];
	const needle = term.toLowerCase();
	return options.filter((option) =>
		(option.label || option.value).toLowerCase().includes(needle),
	);
};
