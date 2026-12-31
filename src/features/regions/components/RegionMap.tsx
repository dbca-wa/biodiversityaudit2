import { useEffect, useRef } from "react";
import L from "leaflet";
import { DATA_URLS, IMAGES } from "@/shared/constants/assets";
import {
	STATE_REGION,
	type RegionProperties,
} from "@/shared/types/region.types";

const TILE_URL =
	"https://kb.dbca.wa.gov.au/geoserver/gwc/service/wmts?" +
	"layer=kaartdijin-boodja-public:mapbox-streets-public&tilematrixset=mercator" +
	"&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/png" +
	"&TileMatrix=mercator:{z}&TileCol={x}&TileRow={y}";

const REGION_STYLE: L.PathOptions = {
	color: "#000000",
	weight: 1,
	fillColor: "#E7E7BB",
	fillOpacity: 0,
};

const REGION_HIGHLIGHT_STYLE: L.PathOptions = {
	color: "#ffffff",
	opacity: 1,
	fillColor: "#CCCCCC",
	fillOpacity: 0,
	weight: 5,
};

/** Button that selects the whole of Western Australia. */
class StateButton extends L.Control {
	constructor(private readonly onClick: () => void) {
		super({ position: "topleft" });
	}

	onAdd(): HTMLElement {
		const button = L.DomUtil.create("button", "");
		button.type = "button";
		button.style.cssText =
			"display:block;background:none;border:0;padding:0;cursor:pointer;text-align:left";
		const image = L.DomUtil.create("img", "", button);
		image.src = IMAGES.wa;
		image.alt = "";
		image.width = 45;
		image.height = 45;
		const text = L.DomUtil.create("span", "", button);
		text.style.display = "block";
		text.textContent = "All Western Australia";
		L.DomEvent.disableClickPropagation(button);
		L.DomEvent.on(button, "click", this.onClick);
		return button;
	}
}

/** Bottom left label showing the code of the subregion under the pointer. */
class HoverLabel extends L.Control {
	private element: HTMLElement | null = null;

	constructor() {
		super({ position: "bottomleft" });
	}

	onAdd(): HTMLElement {
		this.element = L.DomUtil.create("div", "");
		return this.element;
	}

	setText(text: string) {
		if (this.element) this.element.textContent = text;
	}
}

interface RegionMapProps {
	onSelect: (region: RegionProperties) => void;
}

/** Leaflet map of the IBRA subregions. Clicking a subregion selects it. */
export const RegionMap = ({ onSelect }: RegionMapProps) => {
	const container = useRef<HTMLDivElement>(null);
	const selectRef = useRef(onSelect);

	useEffect(() => {
		selectRef.current = onSelect;
	}, [onSelect]);

	useEffect(() => {
		if (!container.current) return;
		const map = L.map(container.current, {
			center: [-25, 120],
			zoom: 5,
			zoomControl: false,
			attributionControl: false,
		});
		L.tileLayer(TILE_URL, { maxZoom: 18 }).addTo(map);

		const label = new HoverLabel();
		map.addControl(label);
		map.addControl(new StateButton(() => selectRef.current(STATE_REGION)));

		const layer = L.geoJSON(undefined, {
			style: REGION_STYLE,
			onEachFeature: (feature, featureLayer) => {
				const properties = feature.properties as RegionProperties;
				featureLayer.on({
					click: () => selectRef.current(properties),
					mouseover: () => {
						(featureLayer as L.Path).setStyle(REGION_HIGHLIGHT_STYLE);
						(featureLayer as L.Path).bringToFront();
						label.setText(properties.SUB_CODE);
					},
					mouseout: () => {
						(featureLayer as L.Path).setStyle(REGION_STYLE);
						label.setText("");
					},
				});
			},
		}).addTo(map);

		const controller = new AbortController();
		fetch(DATA_URLS.ibraGeojson, { signal: controller.signal })
			.then((response) => {
				if (!response.ok) {
					throw new Error(
						`Failed to load region boundaries: ${response.status}`,
					);
				}
				return response.json();
			})
			.then((geojson) => layer.addData(geojson))
			.catch((error: unknown) => {
				if (!controller.signal.aborted) {
					console.error("Could not load region boundaries:", error);
				}
			});

		return () => {
			controller.abort();
			map.remove();
		};
	}, []);

	return (
		<div
			ref={container}
			id="map"
			role="application"
			aria-label="Map of IBRA subregions. Select a subregion to view its profile."
			className="h-[550px] w-full"
		/>
	);
};
