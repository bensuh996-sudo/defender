import { u as useTranslation, r as reactExports, j as jsxRuntimeExports, S as Shield, B as Badge, T as TriangleAlert, P as Package, m as motion, a as Button, L as Lock, X, b as LoaderCircle } from "./index-CoX6Df7O.js";
import { A as AlertStatus, a as AlertType, R as ResourceType, b as AlertSeverity, V as Variant_exhausted_available_limited } from "./backend.d-B28cjpDP.js";
import { M as MapPin, R as Route, a as MapView, S as Stethoscope, U as Utensils, b as Skull } from "./MapView-CucDkFGn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as Label } from "./label-C3LI1IzE.js";
import { I as Input } from "./input-CrUxCuAf.js";
import { P as Plus, S as Skeleton } from "./skeleton-DKDEm5x5.js";
import { u as useListAlerts, a as useListAidPoints, b as useIsNewAccount, c as useCreateAidPoint, T as Textarea } from "./useQueries-DohLkCbc.js";
import { C as Clock } from "./clock-CPoTDhL_.js";
import { R as RefreshCw, A as Activity } from "./refresh-cw-DcAgOH_W.js";
import { A as AnimatePresence } from "./index-DAcEkptp.js";
import { H as House } from "./house-zgR4Wz1B.js";
import { D as Droplets } from "./droplets-C9OLzmHg.js";
function deriveCrisisLevel(alerts) {
  const active = alerts.filter((a) => a.status === AlertStatus.active);
  if (active.some((a) => a.severity === AlertSeverity.critical))
    return "CRITICAL";
  if (active.some((a) => a.severity === AlertSeverity.high)) return "ALERT";
  return "STABLE";
}
const crisisLevelConfig = {
  CRITICAL: {
    label: "CRITICAL",
    labelPl: "KRYTYCZNY",
    className: "bg-destructive/20 text-accent border border-destructive/50",
    dot: "bg-destructive alert-pulse"
  },
  ALERT: {
    label: "ALERT",
    labelPl: "ALERT",
    className: "bg-chart-3/20 text-chart-3 border border-chart-3/50",
    dot: "bg-chart-3"
  },
  STABLE: {
    label: "STABLE",
    labelPl: "STABILNY",
    className: "bg-primary/20 text-primary border border-primary/50",
    dot: "bg-primary"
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
  const props = { size: 13, strokeWidth: 1.5 };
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
const aidTypeConfig = {
  [ResourceType.food]: {
    label: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 12, strokeWidth: 1.5, className: "text-chart-3" })
  },
  [ResourceType.water]: {
    label: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 12, strokeWidth: 1.5, className: "text-blue-400" })
  },
  [ResourceType.shelter]: {
    label: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 12, strokeWidth: 1.5, className: "text-primary" })
  }
};
const aidStatusConfig = {
  [Variant_exhausted_available_limited.available]: {
    labelPl: "Dostępny",
    dot: "bg-primary"
  },
  [Variant_exhausted_available_limited.limited]: {
    labelPl: "Ograniczony",
    dot: "bg-chart-3"
  },
  [Variant_exhausted_available_limited.exhausted]: {
    labelPl: "Wyczerpany",
    dot: "bg-destructive"
  }
};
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
function AddAidPointModal({ lngLat, onClose }) {
  const createAidPoint = useCreateAidPoint();
  const [aidType, setAidType] = reactExports.useState(ResourceType.food);
  const [quantity, setQuantity] = reactExports.useState("1");
  const [contactInfo, setContactInfo] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (lngLat) {
      setAidType(ResourceType.food);
      setQuantity("1");
      setContactInfo("");
      setDescription("");
      setError(null);
    }
  }, [lngLat]);
  if (!lngLat) return null;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const qty = Number.parseInt(quantity, 10);
    if (!contactInfo.trim()) {
      setError("Dane kontaktowe są wymagane.");
      return;
    }
    if (Number.isNaN(qty) || qty < 1) {
      setError("Ilość musi być liczbą większą od 0.");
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
      onClose();
    } catch {
      setError("Błąd podczas dodawania punktu. Spróbuj ponownie.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!lngLat, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border border-border max-w-md p-0 rounded-none",
      "data-ocid": "add-aid-point-dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-5 pt-5 pb-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-accent" }),
            "Nowy Punkt Pomocy"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground h-7 w-7",
              "aria-label": "Zamknij",
              "data-ocid": "add-point-close-button",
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
                "data-ocid": "add-point-type-select",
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
                "data-ocid": "add-point-quantity-input"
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
                "data-ocid": "add-point-contact-input"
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
                "data-ocid": "add-point-description-textarea"
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2",
              "data-ocid": "add-point-error-state",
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
                "data-ocid": "add-point-submit-button",
                children: createAidPoint.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin mr-1.5" }),
                  "Dodawanie..."
                ] }) : "Dodaj punkt"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                className: "font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground",
                "data-ocid": "add-point-cancel-button",
                children: "Anuluj"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function AlertDetailModal({
  alert,
  onClose,
  lang
}) {
  if (!alert) return null;
  const sev = severityConfig[alert.severity];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!alert, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border border-border max-w-md p-0 rounded-none",
      "data-ocid": "alert-detail-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-5 pt-5 pb-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground", children: lang === "pl" ? "Szczegóły Alertu" : "Alert Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground h-7 w-7",
              "aria-label": "Close",
              "data-ocid": "modal-close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-mono text-base font-bold text-foreground leading-snug", children: alert.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `shrink-0 rounded-none font-mono text-[10px] tracking-widest ${sev.classes}`,
                children: sev.label
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground leading-relaxed", children: alert.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 pt-1", children: [
            {
              label: lang === "pl" ? "Typ" : "Type",
              value: alert.alertType,
              icon: alertTypeIcon(alert.alertType)
            },
            {
              label: lang === "pl" ? "Lokalizacja" : "Location",
              value: alert.location,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12, className: "text-muted-foreground" })
            },
            {
              label: lang === "pl" ? "Źródło" : "Source",
              value: alert.source,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 12, className: "text-muted-foreground" })
            },
            {
              label: lang === "pl" ? "Czas" : "Time",
              value: timeAgo(alert.timestamp, lang),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "text-muted-foreground" })
            }
          ].map(({ label, value, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-muted/20 border border-border p-2 space-y-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  icon,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: label })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground truncate uppercase", children: value })
              ]
            },
            label
          )) })
        ] })
      ]
    }
  ) });
}
function AlertSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 space-y-2 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3/4 bg-muted/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-2.5 w-1/2 bg-muted/30" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 bg-muted/30 shrink-0" })
  ] }) });
}
function DashboardPage() {
  const { t, language } = useTranslation();
  const {
    data: rawAlerts,
    isLoading: loadingAlerts,
    isFetching: refreshingAlerts,
    refetch: refetchAlerts,
    dataUpdatedAt: alertsUpdatedAt
  } = useListAlerts();
  const {
    data: aidPoints,
    isLoading: loadingAid,
    isFetching: refreshingAid,
    refetch: refetchAid
  } = useListAidPoints();
  const { data: isNewAccount } = useIsNewAccount();
  const [selectedAlert, setSelectedAlert] = reactExports.useState(null);
  const [selectedMapPoint, setSelectedMapPoint] = reactExports.useState(null);
  const [pendingMapClick, setPendingMapClick] = reactExports.useState(null);
  const [evacuationRoutes, setEvacuationRoutes] = reactExports.useState(false);
  const alerts = [...rawAlerts ?? []].sort(
    (a, b) => Number(b.timestamp - a.timestamp)
  );
  const aidPointsList = aidPoints ?? [];
  const refreshing = refreshingAlerts || refreshingAid;
  const lastRefresh = alertsUpdatedAt ? new Date(alertsUpdatedAt) : /* @__PURE__ */ new Date();
  const handleRefresh = () => {
    refetchAlerts();
    refetchAid();
  };
  const activeAlerts = alerts.filter((a) => a.status === AlertStatus.active);
  const crisisLevel = deriveCrisisLevel(alerts);
  const crisis = crisisLevelConfig[crisisLevel];
  const openRequests = alerts.filter(
    (a) => a.status === AlertStatus.active && a.alertType !== AlertType.threat
  ).length;
  const formatTime = (d) => d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 space-y-4 h-full overflow-auto",
      "data-ocid": "dashboard-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "elevated-card px-4 py-3 flex items-center justify-between gap-3",
            "data-ocid": "crisis-status-bar",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-accent shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg tracking-wider uppercase text-foreground", children: t("dashboard_title") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-2 h-2 rounded-full ${crisis.dot}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: `font-mono text-xs tracking-widest px-3 py-0.5 rounded-none ${crisis.className}`,
                    "data-ocid": "crisis-level-badge",
                    children: language === "pl" ? crisis.labelPl : crisis.label
                  }
                ),
                crisisLevel === "CRITICAL" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    className: "font-mono text-[10px] bg-destructive/10 text-accent border border-destructive/40 rounded-none alert-pulse",
                    "data-ocid": "critical-alert-badge",
                    children: [
                      activeAlerts.length,
                      " ",
                      language === "pl" ? "ALERTÓW" : "ALERTS"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden sm:flex items-center gap-1 font-mono text-[10px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10 }),
                  formatTime(lastRefresh)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleRefresh,
                    disabled: refreshing,
                    className: "text-muted-foreground hover:text-foreground p-1 disabled:opacity-40 transition-smooth",
                    "aria-label": language === "pl" ? "Odśwież" : "Refresh",
                    "data-ocid": "refresh-button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13, className: refreshing ? "animate-spin" : "" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 11, className: "text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-primary uppercase tracking-widest", children: "LIVE" })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", "data-ocid": "stats-bar", children: [
          {
            label: t("active_alerts"),
            value: loadingAlerts ? "—" : String(activeAlerts.length),
            icon: TriangleAlert,
            color: "text-accent",
            ocid: "stat-active-alerts"
          },
          {
            label: language === "pl" ? "Punkty Pomocy" : "Aid Points",
            value: loadingAid ? "—" : String(aidPointsList.length),
            icon: MapPin,
            color: "text-primary",
            ocid: "stat-aid-points"
          },
          {
            label: language === "pl" ? "Otwarte Zgłoszenia" : "Open Requests",
            value: loadingAlerts ? "—" : String(openRequests),
            icon: Package,
            color: "text-chart-3",
            ocid: "stat-open-requests"
          }
        ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.07 },
            className: "elevated-card p-3 space-y-1",
            "data-ocid": stat.ocid,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { size: 13, className: stat.color }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `font-mono text-2xl font-bold leading-none ${stat.color}`,
                    children: stat.value
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider leading-snug", children: stat.label })
            ]
          },
          stat.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "elevated-card flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: t("active_alerts") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                !loadingAlerts && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: `rounded-none font-mono text-[10px] ${activeAlerts.length > 0 ? "bg-destructive/20 text-accent border border-destructive/40" : "bg-primary/20 text-primary border border-primary/40"}`,
                    children: activeAlerts.length
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      disabled: !!isNewAccount,
                      className: "rounded-none font-mono text-[9px] uppercase tracking-widest h-6 px-2 bg-primary/10 text-primary border border-primary/40 hover:bg-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1",
                      "data-ocid": "create-alert-button",
                      "aria-label": "Utwórz alert",
                      children: [
                        isNewAccount ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 9 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 9 }),
                        "Utwórz alert"
                      ]
                    }
                  ),
                  isNewAccount && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-8 z-10 hidden group-hover:flex bg-card border border-border shadow-lg p-2 w-56", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground leading-relaxed", children: "Konto musi mieć minimum 7 dni aby tworzyć alerty" }) })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "divide-y divide-border max-h-80 overflow-auto",
                "data-ocid": "alerts-list",
                children: loadingAlerts ? ["sk-a1", "sk-a2", "sk-a3", "sk-a4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(AlertSkeleton, {}, k)) : activeAlerts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-10 gap-2",
                    "data-ocid": "alerts-empty",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 28, className: "text-primary opacity-40" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Brak aktywnych alertów" : "No active alerts" })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: activeAlerts.map((alert, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    type: "button",
                    initial: { opacity: 0, x: -8 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.05 + i * 0.04 },
                    className: "w-full text-left px-4 py-3 hover:bg-muted/20 transition-smooth",
                    onClick: () => setSelectedAlert(alert),
                    "data-ocid": `alert-row-${alert.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-0.5", children: [
                          alertTypeIcon(alert.alertType),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs font-bold text-foreground truncate", children: alert.title })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-mono text-muted-foreground", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9 }),
                            timeAgo(alert.timestamp, language)
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-mono text-muted-foreground", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 9 }),
                            alert.location
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          className: `shrink-0 rounded-none font-mono text-[10px] tracking-wider ${severityConfig[alert.severity].classes}`,
                          children: severityConfig[alert.severity].label
                        }
                      )
                    ] })
                  },
                  String(alert.id)
                )) })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "elevated-card flex flex-col",
              style: { minHeight: "380px" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: language === "pl" ? "Mapa Punktów Pomocy" : "Aid Points Map" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setEvacuationRoutes((v) => !v),
                        className: `flex items-center gap-1.5 px-2 py-1 font-mono text-[9px] uppercase tracking-wider border transition-smooth ${evacuationRoutes ? "bg-accent/10 border-accent/50 text-accent" : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground"}`,
                        "aria-label": "Trasy ewakuacyjne",
                        "data-ocid": "dashboard-evac-routes-toggle",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 10, strokeWidth: 1.5 }),
                          "Trasy ewakuacyjne"
                        ]
                      }
                    ),
                    !loadingAid && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: [
                      ResourceType.food,
                      ResourceType.water,
                      ResourceType.shelter
                    ].map((type) => {
                      const cfg = aidTypeConfig[type];
                      const count = aidPointsList.filter(
                        (p) => p.aidType === type
                      ).length;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: `font-mono text-[9px] ${cfg.color} flex items-center gap-0.5`,
                          children: [
                            cfg.icon,
                            count
                          ]
                        },
                        type
                      );
                    }) })
                  ] })
                ] }),
                loadingAid ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex items-center justify-center",
                    style: { height: "340px" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 border border-primary border-t-transparent rounded-full animate-spin" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Ładowanie..." : "Loading..." })
                    ] })
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: { height: "340px", position: "relative", flex: "none" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      MapView,
                      {
                        aidPoints: aidPointsList,
                        selectedPointId: (selectedMapPoint == null ? void 0 : selectedMapPoint.id) ?? null,
                        onSelectPoint: setSelectedMapPoint,
                        onMapClick: setPendingMapClick,
                        evacuationRoutes,
                        height: "100%",
                        showClusters: true,
                        useSeedData: true,
                        "data-ocid": "dashboard-map"
                      }
                    )
                  }
                ),
                !loadingAid && !pendingMapClick && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border px-4 py-1.5 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[9px] text-muted-foreground/60 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 8, className: "text-accent/60" }),
                  language === "pl" ? "Kliknij na mapie aby dodać punkt pomocy" : "Click on map to add an aid point"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: selectedMapPoint && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 4 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: 4 },
                    className: "border-t border-border px-4 py-2.5 flex items-center justify-between gap-3",
                    "data-ocid": "dashboard-selected-point",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                        aidTypeConfig[selectedMapPoint.aidType].icon,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `font-mono text-xs font-bold uppercase tracking-wider ${aidTypeConfig[selectedMapPoint.aidType].color} truncate`,
                            children: aidTypeConfig[selectedMapPoint.aidType].labelPl
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground truncate", children: [
                          "— ",
                          selectedMapPoint.quantity
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `w-1.5 h-1.5 rounded-full shrink-0 ${aidStatusConfig[selectedMapPoint.status].dot}`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: aidStatusConfig[selectedMapPoint.status].labelPl })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setSelectedMapPoint(null),
                          className: "text-muted-foreground hover:text-foreground transition-smooth shrink-0",
                          "aria-label": "Zamknij",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                        }
                      )
                    ]
                  }
                ) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDetailModal,
          {
            alert: selectedAlert,
            onClose: () => setSelectedAlert(null),
            lang: language
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddAidPointModal,
          {
            lngLat: pendingMapClick,
            onClose: () => setPendingMapClick(null)
          }
        )
      ]
    }
  );
}
export {
  DashboardPage as default
};
