import { Accordion } from "@/shared/components/accordion/Accordion";
import { TNM_QUESTIONS } from "../utils/questions";
import { TnmQuestionPanel } from "./TnmQuestionPanel";

const ITEMS = TNM_QUESTIONS.map((question) => ({
	id: question.id,
	title: question.title,
	content: <TnmQuestionPanel question={question} />,
}));

export const TnmView = () => (
	<>
		<h2 className="!leading-none font-light tracking-[-1px]">
			Trends &amp; Metrics
		</h2>
		<Accordion items={ITEMS} idPrefix="tnm" />
	</>
);
