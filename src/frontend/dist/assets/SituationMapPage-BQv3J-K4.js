import { n as useLanguage, r as reactExports, j as jsxRuntimeExports, X, m as motion, B as Badge, S as Shield, P as Package, T as TriangleAlert } from "./index-B7BsGDo3.js";
import { A as AlertStatus, R as ResourceType, D as Droplets, H as House, a as AlertType, b as AlertSeverity, V as Variant_exhausted_available_limited } from "./backend.d-Cx2jiEP8.js";
import { u as useListAlerts, a as useListAidPoints } from "./useQueries-pSPXpU9U.js";
import { M as MapPin, A as Activity, R as RefreshCw, U as Utensils, S as Stethoscope, a as Skull } from "./utensils-Ce5ySjJX.js";
import { A as AnimatePresence } from "./index-D0i4inCC.js";
import { C as Clock } from "./clock-CTM8kuej.js";
const RESOURCE_FILTERS = [
  {
    type: ResourceType.food,
    labelEn: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    border: "border-chart-3/50",
    bg: "bg-chart-3/10"
  },
  {
    type: ResourceType.water,
    labelEn: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    border: "border-blue-400/50",
    bg: "bg-blue-400/10"
  },
  {
    type: ResourceType.shelter,
    labelEn: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    border: "border-primary/50",
    bg: "bg-primary/10"
  }
];
const aidTypeConfig = {
  [ResourceType.food]: {
    labelEn: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    bg: "bg-chart-3/15",
    border: "border-chart-3/50",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 13, strokeWidth: 1.5, className: "text-chart-3" })
  },
  [ResourceType.water]: {
    labelEn: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    bg: "bg-blue-400/15",
    border: "border-blue-400/50",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 13, strokeWidth: 1.5, className: "text-blue-400" })
  },
  [ResourceType.shelter]: {
    labelEn: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    bg: "bg-primary/15",
    border: "border-primary/50",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 13, strokeWidth: 1.5, className: "text-primary" })
  }
};
const statusConfig = {
  [Variant_exhausted_available_limited.available]: {
    labelEn: "Available",
    labelPl: "Dostępny",
    dot: "bg-primary"
  },
  [Variant_exhausted_available_limited.limited]: {
    labelEn: "Limited",
    labelPl: "Ograniczony",
    dot: "bg-chart-3"
  },
  [Variant_exhausted_available_limited.exhausted]: {
    labelEn: "Exhausted",
    labelPl: "Wyczerpany",
    dot: "bg-destructive"
  }
};
const severityConfig = {
  [AlertSeverity.critical]: {
    label: "CRITICAL",
    classes: "bg-destructive/20 text-accent border border-destructive/40 alert-pulse"
  },
  [AlertSeverity.high]: {
    label: "HIGH",
    classes: "bg-chart-3/20 text-chart-3 border border-chart-3/40"
  },
  [AlertSeverity.medium]: {
    label: "MEDIUM",
    classes: "bg-chart-3/10 text-chart-3 border border-chart-3/20"
  },
  [AlertSeverity.low]: {
    label: "LOW",
    classes: "bg-muted/40 text-muted-foreground border border-border"
  }
};
function alertTypeIcon(type) {
  const props = { size: 12, strokeWidth: 1.5 };
  switch (type) {
    case AlertType.threat:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { ...props, className: "text-accent" });
    case AlertType.food:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { ...props, className: "text-chart-3" });
    case AlertType.water:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { ...props, className: "text-blue-400" });
    case AlertType.shelter:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(House, { ...props, className: "text-primary" });
    case AlertType.medical:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { ...props, className: "text-chart-4" });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { ...props, className: "text-muted-foreground" });
  }
}
function timeAgo(ts, lang) {
  const ms = Number(ts) / 1e6;
  const diff = Date.now() - ms;
  const secs = Math.floor(diff / 1e3);
  if (secs < 60) return lang === "pl" ? `${secs}s temu` : `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return lang === "pl" ? `${mins}min temu` : `${mins}min ago`;
  const hrs = Math.floor(mins / 60);
  return lang === "pl" ? `${hrs}h temu` : `${hrs}h ago`;
}
function MapCanvas({
  aidPoints,
  alerts,
  activeFilters,
  selectedPoint,
  onSelectPoint,
  lang
}) {
  const filtered = aidPoints.filter(
    (p) => activeFilters.size === 0 || activeFilters.has(p.aidType)
  );
  const activeAlerts = alerts.filter((a) => a.status === AlertStatus.active);
  const lats = filtered.map((p) => p.lat);
  const lngs = filtered.map((p) => p.lng);
  const minLat = lats.length ? Math.min(...lats) : 0;
  const maxLat = lats.length ? Math.max(...lats) : 1;
  const minLng = lngs.length ? Math.min(...lngs) : 0;
  const maxLng = lngs.length ? Math.max(...lngs) : 1;
  const rangeLat = maxLat - minLat || 1;
  const rangeLng = maxLng - minLng || 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full h-full overflow-hidden bg-muted/5",
      style: {
        backgroundImage: "linear-gradient(oklch(0.55 0.18 142 / 0.06) 1px, transparent 1px), linear-gradient(90deg, oklch(0.55 0.18 142 / 0.06) 1px, transparent 1px)",
        backgroundSize: "32px 32px"
      },
      "data-ocid": "situation-map-canvas",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 left-2 font-mono text-[9px] text-muted-foreground/40 uppercase", children: "N" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 left-2 font-mono text-[9px] text-muted-foreground/40 uppercase", children: "S" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 right-2 font-mono text-[9px] text-muted-foreground/40 uppercase", children: "E" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 right-2 font-mono text-[9px] text-muted-foreground/40 uppercase", children: "W" }),
        activeAlerts.slice(0, 4).map((alert, i) => {
          const seed = i / (activeAlerts.length || 1);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.6 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: i * 0.1 },
              className: "absolute rounded-full border border-destructive/30 bg-destructive/5 pointer-events-none",
              style: {
                width: 80 + i * 20,
                height: 80 + i * 20,
                left: `${20 + seed * 55}%`,
                top: `${15 + seed * 50}%`,
                transform: "translate(-50%, -50%)"
              }
            },
            String(alert.id)
          );
        }),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 32, className: "text-muted-foreground opacity-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: lang === "pl" ? "Brak punktów pomocy" : "No aid points" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: filtered.map((point, idx) => {
          const xPct = (point.lng - minLng) / rangeLng * 80 + 10;
          const yPct = (maxLat - point.lat) / rangeLat * 75 + 8;
          const cfg = aidTypeConfig[point.aidType];
          const sCfg = statusConfig[point.status];
          const isSelected = (selectedPoint == null ? void 0 : selectedPoint.id) === point.id;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              initial: { scale: 0, opacity: 0 },
              animate: { scale: isSelected ? 1.3 : 1, opacity: 1 },
              exit: { scale: 0, opacity: 0 },
              transition: { delay: idx * 0.05, type: "spring", stiffness: 300 },
              className: `absolute flex items-center justify-center w-8 h-8 border-2 ${cfg.border} ${cfg.bg} -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-smooth hover:scale-125 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary z-10 ${isSelected ? "ring-1 ring-primary z-20" : ""}`,
              style: { left: `${xPct}%`, top: `${yPct}%` },
              onClick: (e) => {
                e.stopPropagation();
                onSelectPoint(isSelected ? null : point);
              },
              "aria-label": `${lang === "pl" ? cfg.labelPl : cfg.labelEn} · ${point.quantity}`,
              "data-ocid": `map-marker-${point.id}`,
              children: [
                cfg.icon,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${sCfg.dot} border-2 border-background`
                  }
                ),
                !isSelected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 bg-card border border-border px-2 py-1 font-mono text-[9px] text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none z-30 min-w-max", children: [
                  lang === "pl" ? cfg.labelPl : cfg.labelEn,
                  " · ",
                  point.quantity
                ] })
              ]
            },
            String(point.id)
          );
        }) })
      ]
    }
  );
}
function PointDetailPanel({
  point,
  onClose,
  lang
}) {
  const cfg = aidTypeConfig[point.aidType];
  const sCfg = statusConfig[point.status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 8 },
      className: `border ${cfg.border} ${cfg.bg} p-3 space-y-2`,
      "data-ocid": "point-detail-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            cfg.icon,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-xs font-bold uppercase tracking-wider ${cfg.color}`,
                children: lang === "pl" ? cfg.labelPl : cfg.labelEn
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground transition-smooth",
              "aria-label": "Close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-wider", children: lang === "pl" ? "Ilość" : "Quantity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 9, className: "text-muted-foreground" }),
              point.quantity
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-wider", children: lang === "pl" ? "Status" : "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${sCfg.dot}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: lang === "pl" ? sCfg.labelPl : sCfg.labelEn })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-wider", children: lang === "pl" ? "Współrzędne" : "Coordinates" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 9 }),
              point.lat.toFixed(4),
              ", ",
              point.lng.toFixed(4)
            ] })
          ] })
        ] })
      ]
    }
  );
}
function SituationMapPage() {
  const { language } = useLanguage();
  const lang = language;
  const {
    data: rawAlerts,
    isLoading: loadingAlerts,
    isFetching: refreshingAlerts,
    refetch: refetchAlerts
  } = useListAlerts();
  const {
    data: rawAidPoints,
    isLoading: loadingAid,
    isFetching: refreshingAid,
    refetch: refetchAid
  } = useListAidPoints();
  const [activeFilters, setActiveFilters] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const [selectedPoint, setSelectedPoint] = reactExports.useState(
    null
  );
  const alerts = [...rawAlerts ?? []].sort(
    (a, b) => Number(b.timestamp - a.timestamp)
  );
  const aidPoints = rawAidPoints ?? [];
  const activeAlerts = alerts.filter((a) => a.status === AlertStatus.active);
  const refreshing = refreshingAlerts || refreshingAid;
  function toggleFilter(type) {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  }
  const filteredCount = activeFilters.size === 0 ? aidPoints.length : aidPoints.filter((p) => activeFilters.has(p.aidType)).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-full overflow-hidden",
      "data-ocid": "situation-map-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MapPin,
              {
                size: 18,
                className: "text-primary mt-0.5 shrink-0",
                strokeWidth: 1.5
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-base tracking-widest uppercase text-foreground", children: lang === "pl" ? "Mapa Sytuacyjna" : "Situation Map" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground mt-0.5", children: lang === "pl" ? "Punkty kryzysowe · Weryfikowane przez AI · Aktualizowane przez społeczność" : "Real-time crisis points · AI-verified · Community updated" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 11, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-primary uppercase tracking-widest", children: "LIVE" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  refetchAlerts();
                  refetchAid();
                },
                disabled: refreshing,
                className: "text-muted-foreground hover:text-foreground p-1.5 disabled:opacity-40 transition-smooth border border-border hover:border-primary/40",
                "aria-label": lang === "pl" ? "Odśwież" : "Refresh",
                "data-ocid": "map-refresh-button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13, className: refreshing ? "animate-spin" : "" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border-b border-border px-4 py-2 flex items-center gap-2 flex-wrap shrink-0",
            "data-ocid": "map-filter-bar",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest mr-1", children: [
                lang === "pl" ? "Filtr" : "Filter",
                ":"
              ] }),
              RESOURCE_FILTERS.map((f) => {
                const isActive = activeFilters.has(f.type);
                const count = aidPoints.filter((p) => p.aidType === f.type).length;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleFilter(f.type),
                    className: `flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border transition-smooth ${isActive ? `${f.bg} ${f.border} ${f.color}` : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground/40"}`,
                    "data-ocid": `filter-${f.type}`,
                    children: [
                      f.type === ResourceType.food && /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 10, strokeWidth: 1.5 }),
                      f.type === ResourceType.water && /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 10, strokeWidth: 1.5 }),
                      f.type === ResourceType.shelter && /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 10, strokeWidth: 1.5 }),
                      lang === "pl" ? f.labelPl : f.labelEn,
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-60", children: [
                        "(",
                        count,
                        ")"
                      ] })
                    ]
                  },
                  f.type
                );
              }),
              activeFilters.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveFilters(/* @__PURE__ */ new Set()),
                  className: "flex items-center gap-1 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-smooth ml-1",
                  "data-ocid": "filter-clear",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 }),
                    lang === "pl" ? "Wyczyść" : "Clear"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-mono text-[10px] text-muted-foreground", children: [
                filteredCount,
                " ",
                lang === "pl" ? "punktów" : "points"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative overflow-hidden", children: [
            loadingAid ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 border border-primary border-t-transparent rounded-full animate-spin" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: lang === "pl" ? "Ładowanie mapy..." : "Loading map..." })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              MapCanvas,
              {
                aidPoints,
                alerts,
                activeFilters,
                selectedPoint,
                onSelectPoint: setSelectedPoint,
                lang
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "absolute bottom-3 left-3 bg-card/90 border border-border p-2 space-y-1.5 backdrop-blur-sm",
                "data-ocid": "map-legend",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-widest block mb-1", children: lang === "pl" ? "Legenda" : "Legend" }),
                  RESOURCE_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    f.type === ResourceType.food && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Utensils,
                      {
                        size: 10,
                        strokeWidth: 1.5,
                        className: "text-chart-3"
                      }
                    ),
                    f.type === ResourceType.water && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Droplets,
                      {
                        size: 10,
                        strokeWidth: 1.5,
                        className: "text-blue-400"
                      }
                    ),
                    f.type === ResourceType.shelter && /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 10, strokeWidth: 1.5, className: "text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono text-[9px] uppercase ${f.color}`, children: lang === "pl" ? f.labelPl : f.labelEn })
                  ] }, f.type)),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pt-0.5 border-t border-border mt-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-full border border-destructive/50 bg-destructive/10" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase", children: lang === "pl" ? "Strefa zagrożenia" : "Threat zone" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1 pt-0.5 border-t border-border mt-0.5", children: [
                    {
                      dot: "bg-primary",
                      label: lang === "pl" ? "Dost." : "Avail."
                    },
                    { dot: "bg-chart-3", label: lang === "pl" ? "Ogr." : "Lim." },
                    {
                      dot: "bg-destructive",
                      label: lang === "pl" ? "Wycz." : "Exh."
                    }
                  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-1.5 h-1.5 rounded-full ${s.dot}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: s.label })
                  ] }, s.label)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-72 border-l border-border bg-card flex flex-col overflow-hidden shrink-0 hidden lg:flex",
              "data-ocid": "map-sidebar",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border p-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest block mb-2", children: lang === "pl" ? "Wybrany punkt" : "Selected Point" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: selectedPoint ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PointDetailPanel,
                    {
                      point: selectedPoint,
                      onClose: () => setSelectedPoint(null),
                      lang
                    },
                    String(selectedPoint.id)
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.p,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      exit: { opacity: 0 },
                      className: "font-mono text-[10px] text-muted-foreground italic",
                      children: lang === "pl" ? "Kliknij marker na mapie" : "Click a marker on the map"
                    },
                    "empty"
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] font-bold uppercase tracking-widest text-foreground", children: lang === "pl" ? "Aktywne Alerty" : "Active Alerts" }),
                  !loadingAlerts && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: `rounded-none font-mono text-[9px] ${activeAlerts.length > 0 ? "bg-destructive/20 text-accent border border-destructive/40" : "bg-primary/20 text-primary border border-primary/40"}`,
                      children: activeAlerts.length
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-1 overflow-auto divide-y divide-border",
                    "data-ocid": "map-alerts-list",
                    children: loadingAlerts ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 border border-primary border-t-transparent rounded-full animate-spin" }) }) : activeAlerts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex flex-col items-center justify-center py-8 gap-2",
                        "data-ocid": "map-alerts-empty",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 22, className: "text-primary opacity-30" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest text-center", children: lang === "pl" ? "Brak aktywnych alertów" : "No active alerts" })
                        ]
                      }
                    ) : activeAlerts.map((alert, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, x: 8 },
                        animate: { opacity: 1, x: 0 },
                        transition: { delay: 0.04 + i * 0.04 },
                        className: "px-3 py-2.5 space-y-1",
                        "data-ocid": `map-alert-row-${alert.id}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0 flex-1", children: [
                              alertTypeIcon(alert.alertType),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] font-bold text-foreground truncate", children: alert.title })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Badge,
                              {
                                className: `shrink-0 rounded-none font-mono text-[8px] tracking-wider ${severityConfig[alert.severity].classes}`,
                                children: severityConfig[alert.severity].label
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[9px] font-mono text-muted-foreground", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 8 }),
                              alert.location
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 8 }),
                              timeAgo(alert.timestamp, lang)
                            ] })
                          ] })
                        ]
                      },
                      String(alert.id)
                    ))
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  SituationMapPage as default
};
