import { Link, type LinkProps } from "react-router";
import { cn } from "@/shared/utils/cn";

/** Outlined grey link styled as a button, used for calls to action. */
export const ButtonLink = ({ className, ...props }: LinkProps) => (
	<Link
		{...props}
		className={cn(
			"inline-block rounded-md border border-muted px-3 py-1.5 text-center align-middle !text-muted no-underline transition-colors",
			"hover:bg-muted hover:!text-white focus-visible:bg-muted focus-visible:!text-white",
			className,
		)}
	/>
);
