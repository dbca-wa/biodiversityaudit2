import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface PageContainerProps {
	children: ReactNode;
	className?: string;
}

/** Centred, responsive content column. */
export const PageContainer = ({ children, className }: PageContainerProps) => (
	<div
		className={cn(
			"mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px]",
			className,
		)}
	>
		{children}
	</div>
);
