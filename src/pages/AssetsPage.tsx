import { useParams } from "react-router";
import { AssetsView } from "@/features/assets/components/AssetsView";

export const AssetsPage = () => {
	const { type, id } = useParams();
	return <AssetsView type={type} id={id} />;
};
