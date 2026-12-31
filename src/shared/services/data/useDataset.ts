import { useQuery } from "@tanstack/react-query";
import { DATA_URLS } from "@/shared/constants/assets";
import { fetchDataset, type Dataset } from "./dataset";

export type DatasetName = "fauna" | "flora" | "communities" | "wetlands";

export const useDataset = (name: DatasetName) =>
	useQuery<Dataset>({
		queryKey: ["dataset", name],
		queryFn: () => fetchDataset(DATA_URLS[name]),
	});
