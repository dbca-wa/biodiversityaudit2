import { useParams } from "react-router";
import { RegionsView } from "@/features/regions/components/RegionsView";

export const RegionsPage = () => {
	const { type, id } = useParams();
	return <RegionsView type={type} id={id} />;
};
