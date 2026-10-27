// Defender Platform — Version 12: MapLibre GL JS Interactive Map — Build 2026-04-22
import type { AidPointPublic, UserId } from "@/backend.d";
import { ResourceType, Variant_exhausted_available_limited } from "@/backend.d";
import maplibregl from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { Crosshair } from "lucide-react";

// ─── Warsaw seed fallback data ────────────────────────────────────────────────

const MOCK_USER = { toText: () => "aaaaa-aaaaa" } as unknown as UserId;
const SEED_AID_POINTS: AidPointPublic[] = [
  {
    id: 1n,
    aidType: ResourceType.food,
    lat: 52.2297,
    lng: 21.0122,
    contactInfo: "Centrum Logistyczne Wola · tel: +48 22 100 2001",
    quantity: "500 porcji dziennie",
    status: Variant_exhausted_available_limited.available,
    createdBy: MOCK_USER,
    timestamp: BigInt(Date.now()) * 1_000_000n,
  },
  {
    id: 2n,
    aidType: ResourceType.water,
    lat: 52.2354,
    lng: 21.0044,
    contactInfo: "Stacja Uzdatniania Wody Śródmieście · tel: +48 22 100 2002",
    quantity: "2000 litrów",
    status: Variant_exhausted_available_limited.available,
    createdBy: MOCK_USER,
    timestamp: BigInt(Date.now()) * 1_000_000n,
  },
  {
    id: 3n,
    aidType: ResourceType.shelter,
    lat: 52.2177,
    lng: 21.0318,
    contactInfo: "Hala Sportowa Praga · tel: +48 22 100 2003",
    quantity: "120 miejsc",
    status: Variant_exhausted_available_limited.limited,
    createdBy: MOCK_USER,
    timestamp: BigInt(Date.now()) * 1_000_000n,
  },
  {
    id: 4n,
    aidType: ResourceType.food,
    lat: 52.2485,
    lng: 20.9902,
    contactInfo: "Magazyn Bielany · tel: +48 22 100 2004",
    quantity: "300 paczek",
    status: Variant_exhausted_available_limited.limited,
    createdBy: MOCK_USER,
    timestamp: BigInt(Date.now()) * 1_000_000n,
  },
  {
    id: 5n,
    aidType: ResourceType.shelter,
    lat: 52.205,
    lng: 21.025,
    contactInfo: "Schronisko Mokotów · tel: +48 22 100 2005",
    quantity: "80 miejsc",
    status: Variant_exhausted_available_limited.available,
    createdBy: MOCK_USER,
    timestamp: BigInt(Date.now()) * 1_000_000n,
  },
  {
    id: 6n,
    aidType: ResourceType.water,
    lat: 52.263,
    lng: 21.035,
    contactInfo: "Punkt Dystrybucji Żoliborz · tel: +48 22 100 2006",
    quantity: "1500 litrów",
    status: Variant_exhausted_available_limited.exhausted,
    createdBy: MOCK_USER,
    timestamp: BigInt(Date.now()) * 1_000_000n,
  },
];

// ─── Evacuation routes (Warsaw corridors) ─────────────────────────────────────

const EVACUATION_ROUTES_GEOJSON: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Trasa N: Warszawa → Modlin" },
      geometry: {
        type: "LineString",
        coordinates: [
          [21.0122, 52.2297],
          [20.985, 52.275],
          [20.952, 52.315],
          [20.921, 52.362],
          [20.891, 52.402],
          [20.668, 52.451],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Trasa W: Warszawa → Łódź A2" },
      geometry: {
        type: "LineString",
        coordinates: [
          [21.0122, 52.2297],
          [20.942, 52.21],
          [20.842, 52.18],
          [20.71, 52.145],
          [20.512, 52.095],
          [20.22, 51.98],
          [19.96, 51.762],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Trasa E: Warszawa → Terespol" },
      geometry: {
        type: "LineString",
        coordinates: [
          [21.0122, 52.2297],
          [21.152, 52.235],
          [21.342, 52.225],
          [21.582, 52.195],
          [21.852, 52.16],
          [22.22, 52.115],
          [23.61, 52.077],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Trasa S: Warszawa → Kraków A1" },
      geometry: {
        type: "LineString",
        coordinates: [
          [21.0122, 52.2297],
          [21.025, 52.155],
          [21.015, 52.045],
          [21.001, 51.912],
          [20.98, 51.752],
          [20.612, 51.405],
          [20.012, 50.062],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Trasa Lotnisko: Warszawa → Okęcie" },
      geometry: {
        type: "LineString",
        coordinates: [
          [21.0122, 52.2297],
          [20.985, 52.215],
          [20.975, 52.195],
          [20.968, 52.175],
          [20.966, 52.166],
        ],
      },
    },
  ],
};

const EVAC_SOURCE_ID = "evacuation-routes";
const EVAC_LAYER_LINE_ID = "evacuation-routes-line";
const EVAC_LAYER_LABEL_ID = "evacuation-routes-label";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const TYPE_COLORS: Record<ResourceType, string> = {
  [ResourceType.food]: "#f97316",
  [ResourceType.water]: "#60a5fa",
  [ResourceType.shelter]: "#22c55e",
};

const TYPE_LABELS: Record<ResourceType, string> = {
  [ResourceType.food]: "Żywność",
  [ResourceType.water]: "Woda",
  [ResourceType.shelter]: "Schronienie",
};

const STATUS_LABELS: Record<Variant_exhausted_available_limited, string> = {
  [Variant_exhausted_available_limited.available]: "Dostępny",
  [Variant_exhausted_available_limited.limited]: "Ograniczony",
  [Variant_exhausted_available_limited.exhausted]: "Wyczerpany",
};

const STATUS_COLORS: Record<Variant_exhausted_available_limited, string> = {
  [Variant_exhausted_available_limited.available]: "#22c55e",
  [Variant_exhausted_available_limited.limited]: "#f97316",
  [Variant_exhausted_available_limited.exhausted]: "#ef4444",
};

function makeMarkerEl(
  color: string,
  statusColor: string,
  isSelected: boolean,
): HTMLElement {
  const el = document.createElement("div");
  el.className = "map-marker-el";
  el.style.cssText = `
    width: ${isSelected ? "40px" : "32px"};
    height: ${isSelected ? "40px" : "32px"};
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    background: ${color};
    border: 2px solid rgba(255,255,255,0.8);
    box-shadow: 0 0 8px ${color}88, 0 2px 12px rgba(0,0,0,0.6);
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
  `;

  // Status dot
  const dot = document.createElement("div");
  dot.style.cssText = `
    position: absolute;
    top: -4px;
    right: -4px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${statusColor};
    border: 1.5px solid #0d1117;
    transform: rotate(45deg);
  `;
  el.appendChild(dot);

  return el;
}

function makeClusterEl(count: number): HTMLElement {
  const el = document.createElement("div");
  el.style.cssText = `
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: oklch(0.62 0.22 23 / 0.85);
    border: 2px solid oklch(0.62 0.22 23);
    box-shadow: 0 0 12px oklch(0.62 0.22 23 / 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  `;
  el.textContent = String(count);
  return el;
}

// ─── Helper: add/remove evacuation layers ─────────────────────────────────────

function addEvacuationLayers(map: maplibregl.Map) {
  if (map.getSource(EVAC_SOURCE_ID)) return; // already added

  map.addSource(EVAC_SOURCE_ID, {
    type: "geojson",
    data: EVACUATION_ROUTES_GEOJSON,
  });

  map.addLayer({
    id: EVAC_LAYER_LINE_ID,
    type: "line",
    source: EVAC_SOURCE_ID,
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#ff6b35",
      "line-width": 3,
      "line-opacity": 0.7,
      "line-dasharray": [6, 3],
    },
  });

  map.addLayer({
    id: EVAC_LAYER_LABEL_ID,
    type: "symbol",
    source: EVAC_SOURCE_ID,
    layout: {
      "symbol-placement": "line",
      "text-field": ["get", "name"],
      "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
      "text-size": 11,
      "text-offset": [0, -1],
      "text-anchor": "bottom",
      "text-keep-upright": true,
      "symbol-spacing": 300,
    },
    paint: {
      "text-color": "#ff6b35",
      "text-halo-color": "#0d1117",
      "text-halo-width": 2,
      "text-opacity": 0.9,
    },
  });
}

function removeEvacuationLayers(map: maplibregl.Map) {
  if (map.getLayer(EVAC_LAYER_LABEL_ID)) map.removeLayer(EVAC_LAYER_LABEL_ID);
  if (map.getLayer(EVAC_LAYER_LINE_ID)) map.removeLayer(EVAC_LAYER_LINE_ID);
  if (map.getSource(EVAC_SOURCE_ID)) map.removeSource(EVAC_SOURCE_ID);
}

// ─── MapView Props ────────────────────────────────────────────────────────────

export interface MapViewProps {
  aidPoints: AidPointPublic[];
  activeFilters?: Set<ResourceType>;
  selectedPointId?: bigint | null;
  onSelectPoint?: (point: AidPointPublic | null) => void;
  onSendMessage?: (point: AidPointPublic) => void;
  /** Called when the user clicks on the map background (not on a marker) */
  onMapClick?: (lngLat: { lng: number; lat: number }) => void;
  /** When true, renders dashed evacuation route overlays on the map */
  evacuationRoutes?: boolean;
  height?: string;
  showClusters?: boolean;
  useSeedData?: boolean;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MapView({
  aidPoints,
  activeFilters,
  selectedPointId,
  onSelectPoint,
  onSendMessage,
  onMapClick,
  evacuationRoutes = false,
  height = "100%",
  showClusters = true,
  useSeedData = true,
}: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const clusterMarkersRef = useRef<maplibregl.Marker[]>([]);
  const onMapClickRef = useRef(onMapClick);
  const [mapReady, setMapReady] = useState(false);
  const [geolocating, setGeolocating] = useState(false);

  // Keep callback ref current so the map.on('click') closure never stales
  useEffect(() => {
    onMapClickRef.current = onMapClick;
  }, [onMapClick]);

  const displayPoints =
    aidPoints.length === 0 && useSeedData ? SEED_AID_POINTS : aidPoints;

  const filteredPoints =
    activeFilters && activeFilters.size > 0
      ? displayPoints.filter((p) => activeFilters.has(p.aidType))
      : displayPoints;

  // ── Initialize map ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap",
            maxzoom: 19,
          },
        },
        layers: [
          {
            id: "osm",
            type: "raster",
            source: "osm",
            paint: {
              "raster-brightness-min": 0.05,
              "raster-brightness-max": 0.85,
              "raster-saturation": -0.5,
              "raster-contrast": 0.1,
              "raster-opacity": 1,
            },
          },
        ],
      },
      center: [21.0122, 52.2297],
      zoom: 11,
      minZoom: 2,
      maxZoom: 18,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right",
    );

    map.on("load", () => {
      setMapReady(true);
      map.resize();
    });

    // Map background click — fires only when the click target is NOT a marker
    map.on("click", (e) => {
      // If the original DOM event target is a marker element, skip
      const target = e.originalEvent.target as HTMLElement | null;
      if (target?.closest(".map-marker-el")) return;
      onMapClickRef.current?.({ lng: e.lngLat.lng, lat: e.lngLat.lat });
    });

    mapRef.current = map;

    let resizeObserver: ResizeObserver | null = null;
    if (mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        mapRef.current?.resize();
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    const handleWindowResize = () => {
      mapRef.current?.resize();
    };
    window.addEventListener("resize", handleWindowResize);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleWindowResize);
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
      clusterMarkersRef.current = [];
      setMapReady(false);
    };
  }, []);

  // ── Evacuation routes toggle ─────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    if (evacuationRoutes) {
      addEvacuationLayers(map);
    } else {
      removeEvacuationLayers(map);
    }
  }, [evacuationRoutes, mapReady]);

  // ── Render markers ──────────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    // Remove old markers
    for (const marker of markersRef.current.values()) {
      marker.remove();
    }
    markersRef.current.clear();

    for (const clusterMarker of clusterMarkersRef.current) {
      clusterMarker.remove();
    }
    clusterMarkersRef.current = [];

    if (!showClusters || filteredPoints.length <= 6) {
      // Render individual markers
      for (const point of filteredPoints) {
        const color = TYPE_COLORS[point.aidType];
        const statusColor = STATUS_COLORS[point.status];
        const isSelected = selectedPointId === point.id;
        const el = makeMarkerEl(color, statusColor, isSelected);

        const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
          .setLngLat([point.lng, point.lat])
          .addTo(map);

        const popupContent = buildPopupHTML(point, onSendMessage);
        const popup = new maplibregl.Popup({
          offset: 25,
          className: "defender-popup",
          closeButton: false,
          maxWidth: "260px",
        }).setHTML(popupContent);

        marker.setPopup(popup);
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          if (onSelectPoint) {
            const isCurrentlySelected = selectedPointId === point.id;
            onSelectPoint(isCurrentlySelected ? null : point);
          }
        });

        if (onSendMessage) {
          popup.on("open", () => {
            const btn = document.getElementById(`popup-send-msg-${point.id}`);
            if (btn) {
              btn.onclick = () => {
                onSendMessage(point);
                marker.togglePopup();
              };
            }
          });
        }

        markersRef.current.set(String(point.id), marker);
      }
    } else {
      // Simple manual clustering by proximity
      const clusters = clusterPoints(filteredPoints, map);

      for (const cluster of clusters) {
        if (cluster.points.length === 1) {
          const point = cluster.points[0];
          const color = TYPE_COLORS[point.aidType];
          const statusColor = STATUS_COLORS[point.status];
          const isSelected = selectedPointId === point.id;
          const el = makeMarkerEl(color, statusColor, isSelected);

          const marker = new maplibregl.Marker({
            element: el,
            anchor: "bottom",
          })
            .setLngLat([point.lng, point.lat])
            .addTo(map);

          const popup = new maplibregl.Popup({
            offset: 25,
            className: "defender-popup",
            closeButton: false,
            maxWidth: "260px",
          }).setHTML(buildPopupHTML(point, onSendMessage));

          marker.setPopup(popup);
          el.addEventListener("click", (e) => {
            e.stopPropagation();
            if (onSelectPoint) {
              onSelectPoint(selectedPointId === point.id ? null : point);
            }
          });

          if (onSendMessage) {
            popup.on("open", () => {
              const btn = document.getElementById(`popup-send-msg-${point.id}`);
              if (btn)
                btn.onclick = () => {
                  onSendMessage(point);
                  marker.togglePopup();
                };
            });
          }

          markersRef.current.set(String(point.id), marker);
        } else {
          const el = makeClusterEl(cluster.points.length);
          const marker = new maplibregl.Marker({
            element: el,
            anchor: "center",
          })
            .setLngLat([cluster.lng, cluster.lat])
            .addTo(map);

          el.addEventListener("click", (e) => {
            e.stopPropagation();
            map.flyTo({
              center: [cluster.lng, cluster.lat],
              zoom: map.getZoom() + 2,
              duration: 500,
            });
          });

          clusterMarkersRef.current.push(marker);
        }
      }
    }
  }, [
    filteredPoints,
    mapReady,
    selectedPointId,
    showClusters,
    onSelectPoint,
    onSendMessage,
  ]);

  // ── Geolocation ─────────────────────────────────────────────────────────────
  const handleGeolocate = () => {
    if (!mapRef.current || geolocating) return;
    setGeolocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        mapRef.current?.flyTo({
          center: [pos.coords.longitude, pos.coords.latitude],
          zoom: 14,
          duration: 1200,
        });
        setGeolocating(false);
      },
      () => setGeolocating(false),
      { timeout: 8000 },
    );
  };

  return (
    <div
      className="relative bg-background"
      style={
        height === "100%"
          ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
          : { position: "relative", height, width: "100%" }
      }
      data-ocid="map-view"
    >
      {/* Map container — must fill parent completely */}
      <div
        ref={mapContainerRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      />

      {/* Loading overlay */}
      {!mapReady && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background z-10">
          <div className="w-8 h-8 border border-primary border-t-transparent rounded-full animate-spin" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            Ładowanie mapy...
          </span>
        </div>
      )}

      {/* Evacuation routes legend */}
      {evacuationRoutes && mapReady && (
        <div
          className="absolute top-3 left-3 z-20 px-3 py-2 bg-card border border-border text-xs font-mono"
          style={{ backdropFilter: "blur(8px)" }}
          data-ocid="map-evac-legend"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="inline-block w-6 h-0.5"
              style={{
                background:
                  "repeating-linear-gradient(90deg,#ff6b35 0,#ff6b35 6px,transparent 6px,transparent 9px)",
              }}
            />
            <span
              style={{ color: "#ff6b35" }}
              className="uppercase tracking-widest text-[10px]"
            >
              Trasy ewakuacyjne
            </span>
          </div>
          {EVACUATION_ROUTES_GEOJSON.features.map((f) => (
            <div
              key={f.properties?.name as string}
              className="text-[9px] text-muted-foreground leading-5 truncate max-w-[180px]"
            >
              {f.properties?.name as string}
            </div>
          ))}
        </div>
      )}

      {/* Geolocation button */}
      <button
        type="button"
        onClick={handleGeolocate}
        disabled={geolocating}
        aria-label="Pokaż moją lokalizację"
        data-ocid="map-geolocate-button"
        className="absolute bottom-4 right-4 z-20 p-2.5 bg-card border border-border text-accent hover:bg-muted hover:border-accent/40 transition-smooth disabled:opacity-40 shadow-lg"
        style={{ backdropFilter: "blur(8px)" }}
      >
        <Crosshair
          size={16}
          className={geolocating ? "animate-spin" : ""}
          strokeWidth={1.5}
        />
      </button>

      {/* Popup styles injected via style tag */}
      <style>{POPUP_STYLES}</style>
    </div>
  );
}

// ─── Popup HTML builder ───────────────────────────────────────────────────────

function buildPopupHTML(
  point: AidPointPublic,
  onSendMessage?: ((p: AidPointPublic) => void) | undefined,
): string {
  const color = TYPE_COLORS[point.aidType];
  const statusColor = STATUS_COLORS[point.status];
  const typeLabel = TYPE_LABELS[point.aidType];
  const statusLabel = STATUS_LABELS[point.status];
  const hasSendMsg = !!onSendMessage;

  return `
    <div class="defender-popup-inner">
      <div class="defender-popup-header" style="border-color: ${color}44">
        <span class="defender-popup-type" style="color: ${color}">${typeLabel.toUpperCase()}</span>
        <span class="defender-popup-status" style="color: ${statusColor}">
          <span class="defender-popup-dot" style="background: ${statusColor}"></span>
          ${statusLabel}
        </span>
      </div>
      <p class="defender-popup-desc">${point.contactInfo || "Brak danych kontaktowych"}</p>
      <div class="defender-popup-row">
        <span class="defender-popup-label">Ilość</span>
        <span class="defender-popup-value">${point.quantity}</span>
      </div>
      <div class="defender-popup-row">
        <span class="defender-popup-label">Koord.</span>
        <span class="defender-popup-value">${point.lat.toFixed(4)}, ${point.lng.toFixed(4)}</span>
      </div>
      ${
        hasSendMsg
          ? `<button id="popup-send-msg-${point.id}" class="defender-popup-btn" style="border-color: ${color}66; color: ${color}">
              Wyślij wiadomość
            </button>`
          : ""
      }
    </div>
  `;
}

// ─── Popup CSS ────────────────────────────────────────────────────────────────

const POPUP_STYLES = `
  .defender-popup .maplibregl-popup-content {
    background: oklch(0.16 0.01 265);
    border: 1px solid oklch(0.2 0.01 265);
    border-radius: 2px;
    padding: 0;
    box-shadow: 0 8px 32px rgba(0,0,0,0.7), 0 0 0 1px oklch(0.2 0.01 265);
    font-family: 'JetBrains Mono', monospace;
    min-width: 220px;
  }
  .defender-popup .maplibregl-popup-tip {
    border-top-color: oklch(0.2 0.01 265) !important;
    border-bottom-color: oklch(0.2 0.01 265) !important;
  }
  .defender-popup-inner {
    padding: 12px;
  }
  .defender-popup-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 8px;
    margin-bottom: 8px;
    border-bottom: 1px solid;
  }
  .defender-popup-type {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
  }
  .defender-popup-status {
    font-size: 10px;
    display: flex;
    align-items: center;
    gap: 4px;
    letter-spacing: 0.05em;
  }
  .defender-popup-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }
  .defender-popup-desc {
    font-size: 11px;
    color: oklch(0.85 0.01 265);
    margin: 0 0 8px 0;
    line-height: 1.5;
  }
  .defender-popup-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
  }
  .defender-popup-label {
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: oklch(0.6 0.01 265);
  }
  .defender-popup-value {
    font-size: 10px;
    color: oklch(0.96 0.01 265);
  }
  .defender-popup-btn {
    margin-top: 10px;
    width: 100%;
    padding: 6px 0;
    background: transparent;
    border: 1px solid;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }
  .defender-popup-btn:hover {
    background: oklch(0.62 0.22 23 / 0.15);
  }
  .maplibregl-ctrl-attrib {
    background: oklch(0.16 0.01 265 / 0.8) !important;
    color: oklch(0.6 0.01 265) !important;
    font-size: 10px !important;
    border-radius: 2px !important;
  }
  .maplibregl-ctrl-attrib a {
    color: oklch(0.55 0.18 142) !important;
  }
`;

// ─── Simple proximity clustering ─────────────────────────────────────────────

interface Cluster {
  lat: number;
  lng: number;
  points: AidPointPublic[];
}

function clusterPoints(
  points: AidPointPublic[],
  map: maplibregl.Map,
): Cluster[] {
  const zoom = map.getZoom();
  const clusterRadiusDeg =
    zoom < 10 ? 0.2 : zoom < 12 ? 0.05 : zoom < 14 ? 0.015 : 0;

  if (clusterRadiusDeg === 0) {
    return points.map((p) => ({ lat: p.lat, lng: p.lng, points: [p] }));
  }

  const used = new Set<number>();
  const clusters: Cluster[] = [];

  for (let i = 0; i < points.length; i++) {
    if (used.has(i)) continue;
    const group: AidPointPublic[] = [points[i]];
    used.add(i);

    for (let j = i + 1; j < points.length; j++) {
      if (used.has(j)) continue;
      const dLat = Math.abs(points[i].lat - points[j].lat);
      const dLng = Math.abs(points[i].lng - points[j].lng);
      if (dLat < clusterRadiusDeg && dLng < clusterRadiusDeg) {
        group.push(points[j]);
        used.add(j);
      }
    }

    const avgLat = group.reduce((s, p) => s + p.lat, 0) / group.length;
    const avgLng = group.reduce((s, p) => s + p.lng, 0) / group.length;
    clusters.push({ lat: avgLat, lng: avgLng, points: group });
  }

  return clusters;
}
