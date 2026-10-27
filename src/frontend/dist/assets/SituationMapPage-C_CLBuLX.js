import { c as useLanguage, r as reactExports, j as jsxRuntimeExports, X, m as motion, B as Badge, S as Shield, P as Package, T as TriangleAlert, a as Button, b as LoaderCircle } from "./index-CoX6Df7O.js";
import { A as AlertStatus, R as ResourceType, a as AlertType, b as AlertSeverity, V as Variant_exhausted_available_limited } from "./backend.d-B28cjpDP.js";
import { M as MapPin, R as Route, U as Utensils, a as MapView, S as Stethoscope, b as Skull } from "./MapView-CucDkFGn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as Label } from "./label-C3LI1IzE.js";
import { I as Input } from "./input-CrUxCuAf.js";
import { u as useListAlerts, a as useListAidPoints, c as useCreateAidPoint, T as Textarea } from "./useQueries-DohLkCbc.js";
import { A as Activity, R as RefreshCw } from "./refresh-cw-DcAgOH_W.js";
import { D as Droplets } from "./droplets-C9OLzmHg.js";
import { H as House } from "./house-zgR4Wz1B.js";
import { A as AnimatePresence } from "./index-DAcEkptp.js";
import { C as Clock } from "./clock-CPoTDhL_.js";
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
function AddAidPointModal({ lngLat, onClose, lang }) {
  const createAidPoint = useCreateAidPoint();
  const [aidType, setAidType] = reactExports.useState(ResourceType.food);
  const [quantity, setQuantity] = reactExports.useState("1");
  const [contactInfo, setContactInfo] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  if (!lngLat) return null;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const qty = Number.parseInt(quantity, 10);
    if (!contactInfo.trim()) {
      setError(
        lang === "pl" ? "Dane kontaktowe są wymagane." : "Contact info is required."
      );
      return;
    }
    if (Number.isNaN(qty) || qty < 1) {
      setError(
        lang === "pl" ? "Ilość musi być liczbą większą od 0." : "Quantity must be greater than 0."
      );
      return;
    }
    try {
      await createAidPoint.mutateAsync({
        aidType,
        quantity: qty,
        lat: lngLat.lat,
        lng: lngLat.lng,
        contactInfo: contactInfo.trim()
      });
      setAidType(ResourceType.food);
      setQuantity("1");
      setContactInfo("");
      setDescription("");
      onClose();
    } catch {
      setError(
        lang === "pl" ? "Błąd podczas dodawania punktu. Spróbuj ponownie." : "Failed to add point. Please try again."
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!lngLat, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border border-border max-w-md p-0 rounded-none",
      "data-ocid": "situation-add-aid-point-dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-5 pt-5 pb-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-accent" }),
            lang === "pl" ? "Nowy Punkt Pomocy" : "New Aid Point"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground h-7 w-7",
              "aria-label": "Zamknij",
              "data-ocid": "situation-add-point-close-button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "px-5 py-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-muted-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 10, className: "text-accent" }),
            "📍",
            " ",
            lngLat.lat.toFixed(4),
            ", ",
            lngLat.lng.toFixed(4)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Typ pomocy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: aidType,
                onChange: (e) => setAidType(e.target.value),
                className: "w-full bg-background border border-input px-3 py-2 font-mono text-xs text-foreground focus:outline-none focus:border-accent/50 transition-smooth appearance-none",
                "data-ocid": "situation-add-point-type-select",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ResourceType.food, children: "Jedzenie" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ResourceType.water, children: "Woda" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ResourceType.shelter, children: "Schronienie" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Ilość" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: 1,
                value: quantity,
                onChange: (e) => setQuantity(e.target.value),
                className: "font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none",
                placeholder: "np. 100",
                "data-ocid": "situation-add-point-quantity-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
              "Dane kontaktowe ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "text",
                value: contactInfo,
                onChange: (e) => setContactInfo(e.target.value),
                className: "font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none",
                placeholder: "tel. / adres / osoba kontaktowa",
                "data-ocid": "situation-add-point-contact-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
              "Opis",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "(opcjonalnie)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: description,
                onChange: (e) => setDescription(e.target.value),
                className: "font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none resize-none",
                placeholder: "Dodatkowe informacje...",
                rows: 2,
                "data-ocid": "situation-add-point-description-textarea"
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2",
              "data-ocid": "situation-add-point-error-state",
              children: error
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: createAidPoint.isPending,
                className: "flex-1 font-mono text-xs uppercase tracking-widest rounded-none bg-primary hover:bg-primary/90 text-primary-foreground",
                "data-ocid": "situation-add-point-submit-button",
                children: createAidPoint.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin mr-1.5" }),
                  lang === "pl" ? "Dodawanie..." : "Adding..."
                ] }) : lang === "pl" ? "Dodaj punkt" : "Add point"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                className: "font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground",
                "data-ocid": "situation-add-point-cancel-button",
                children: lang === "pl" ? "Anuluj" : "Cancel"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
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
              "data-ocid": "point-detail-close",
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-wider", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${sCfg.dot}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: lang === "pl" ? sCfg.labelPl : sCfg.labelEn })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-wider", children: lang === "pl" ? "Kontakt" : "Contact" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-foreground leading-snug", children: point.contactInfo || (lang === "pl" ? "Brak danych" : "No data") })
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
    refetch: refetchAid,
    isFetching: refreshingAid
  } = useListAidPoints();
  const [activeFilters, setActiveFilters] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const [selectedPoint, setSelectedPoint] = reactExports.useState(
    null
  );
  const [pendingMapClick, setPendingMapClick] = reactExports.useState(null);
  const [evacuationRoutes, setEvacuationRoutes] = reactExports.useState(false);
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
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setEvacuationRoutes((v) => !v),
                className: `flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider border transition-smooth ${evacuationRoutes ? "bg-accent/10 border-accent/50 text-accent" : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground"}`,
                "aria-pressed": evacuationRoutes,
                "aria-label": "Trasy ewakuacyjne",
                "data-ocid": "situation-evac-routes-toggle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 10, strokeWidth: 1.5 }),
                  "Trasy ewakuacyjne"
                ]
              }
            ),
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
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-muted-foreground/50 flex items-center gap-1 ml-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 8, className: "text-accent/50" }),
                lang === "pl" ? "Kliknij mapę → dodaj punkt" : "Click map → add point"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 min-h-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex-1 min-h-0",
              style: { position: "relative", minHeight: 0, overflow: "hidden" },
              "data-ocid": "situation-map-canvas",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MapView,
                  {
                    aidPoints,
                    activeFilters,
                    selectedPointId: (selectedPoint == null ? void 0 : selectedPoint.id) ?? null,
                    onSelectPoint: setSelectedPoint,
                    onMapClick: setPendingMapClick,
                    evacuationRoutes,
                    height: "100%",
                    showClusters: true,
                    useSeedData: true
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "absolute bottom-3 left-3 bg-card/90 border border-border p-2 space-y-1.5 backdrop-blur-sm z-10",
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
              ]
            }
          ),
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border px-3 py-2 bg-accent/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[9px] text-accent/80 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 9, className: "text-accent" }),
                  lang === "pl" ? "Kliknij na mapie aby dodać nowy punkt pomocy" : "Click on map to add a new aid point"
                ] }) }),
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
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddAidPointModal,
          {
            lngLat: pendingMapClick,
            onClose: () => setPendingMapClick(null),
            lang
          }
        )
      ]
    }
  );
}
export {
  SituationMapPage as default
};
