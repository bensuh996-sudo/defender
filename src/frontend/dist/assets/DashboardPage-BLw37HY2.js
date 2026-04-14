import { u as useTranslation, r as reactExports, j as jsxRuntimeExports, S as Shield, B as Badge, T as TriangleAlert, P as Package, m as motion, a as Button, X } from "./index-B7BsGDo3.js";
import { A as AlertStatus, a as AlertType, R as ResourceType, b as AlertSeverity, H as House, D as Droplets, V as Variant_exhausted_available_limited } from "./backend.d-Cx2jiEP8.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-Dr3SGLhI.js";
import { S as Skeleton } from "./skeleton-D6_mzxkD.js";
import { u as useListAlerts, a as useListAidPoints } from "./useQueries-pSPXpU9U.js";
import { C as Clock } from "./clock-CTM8kuej.js";
import { R as RefreshCw, A as Activity, M as MapPin, S as Stethoscope, U as Utensils, a as Skull } from "./utensils-Ce5ySjJX.js";
import { A as AnimatePresence } from "./index-D0i4inCC.js";
import "./index-C1atFYRj.js";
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
    bg: "bg-chart-3/10",
    border: "border-chart-3/40",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 12, strokeWidth: 1.5, className: "text-chart-3" })
  },
  [ResourceType.water]: {
    label: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/40",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 12, strokeWidth: 1.5, className: "text-blue-400" })
  },
  [ResourceType.shelter]: {
    label: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/40",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 12, strokeWidth: 1.5, className: "text-primary" })
  }
};
const aidStatusConfig = {
  [Variant_exhausted_available_limited.available]: {
    label: "Available",
    labelPl: "Dostępny",
    dot: "bg-primary"
  },
  [Variant_exhausted_available_limited.limited]: {
    label: "Limited",
    labelPl: "Ograniczony",
    dot: "bg-chart-3"
  },
  [Variant_exhausted_available_limited.exhausted]: {
    label: "Exhausted",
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
function AidPointCard({
  point,
  lang,
  index
}) {
  const typeCfg = aidTypeConfig[point.aidType];
  const statusCfg = aidStatusConfig[point.status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: index * 0.06 },
      className: `border ${typeCfg.border} ${typeCfg.bg} p-3 space-y-2`,
      "data-ocid": `aid-point-${point.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            typeCfg.icon,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-[10px] font-bold uppercase tracking-wider ${typeCfg.color}`,
                children: lang === "pl" ? typeCfg.labelPl : typeCfg.label
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-1.5 h-1.5 rounded-full ${statusCfg.dot}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase", children: lang === "pl" ? statusCfg.labelPl : statusCfg.label })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 9, className: "text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground truncate", children: point.quantity })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 9, className: "text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-muted-foreground truncate", children: [
              point.lat.toFixed(2),
              ", ",
              point.lng.toFixed(2)
            ] })
          ] })
        ] })
      ]
    }
  );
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
  const [selectedAlert, setSelectedAlert] = reactExports.useState(null);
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
              !loadingAlerts && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `rounded-none font-mono text-[10px] ${activeAlerts.length > 0 ? "bg-destructive/20 text-accent border border-destructive/40" : "bg-primary/20 text-primary border border-primary/40"}`,
                  children: activeAlerts.length
                }
              )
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "elevated-card flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: language === "pl" ? "Punkty Pomocy" : "Aid Points" }),
              !loadingAid && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: [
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
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "relative bg-muted/10 overflow-hidden",
                style: {
                  height: "200px",
                  backgroundImage: "linear-gradient(oklch(0.55 0.18 142 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(0.55 0.18 142 / 0.07) 1px, transparent 1px)",
                  backgroundSize: "24px 24px"
                },
                "data-ocid": "aid-map-area",
                children: loadingAid ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 border border-primary border-t-transparent rounded-full animate-spin" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: t("loading") })
                ] }) }) : aidPointsList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MapPin,
                    {
                      size: 24,
                      className: "text-muted-foreground opacity-30"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Brak punktów" : "No aid points" })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1 left-2 font-mono text-[8px] text-muted-foreground/50", children: "N" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1 left-2 font-mono text-[8px] text-muted-foreground/50", children: "S" }),
                  (() => {
                    const lats = aidPointsList.map((p) => p.lat);
                    const lngs = aidPointsList.map((p) => p.lng);
                    const minLat = Math.min(...lats);
                    const maxLat = Math.max(...lats);
                    const minLng = Math.min(...lngs);
                    const maxLng = Math.max(...lngs);
                    const rangeOrOne = (v) => v === 0 ? 1 : v;
                    return aidPointsList.map((point, idx) => {
                      const xPct = (point.lng - minLng) / rangeOrOne(maxLng - minLng) * 80 + 10;
                      const yPct = (maxLat - point.lat) / rangeOrOne(maxLat - minLat) * 70 + 10;
                      const cfg = aidTypeConfig[point.aidType];
                      const sCfg = aidStatusConfig[point.status];
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.div,
                        {
                          initial: { scale: 0, opacity: 0 },
                          animate: { scale: 1, opacity: 1 },
                          transition: {
                            delay: idx * 0.08,
                            type: "spring",
                            stiffness: 300
                          },
                          className: `absolute flex items-center justify-center w-7 h-7 border ${cfg.border} ${cfg.bg} -translate-x-1/2 -translate-y-1/2 group cursor-default`,
                          style: { left: `${xPct}%`, top: `${yPct}%` },
                          title: `${point.quantity} · ${cfg.label}`,
                          "data-ocid": `aid-marker-${point.id}`,
                          children: [
                            cfg.icon,
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: `absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${sCfg.dot} border border-background`
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-card border border-border px-2 py-1 font-mono text-[9px] text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none z-10", children: [
                              cfg.label,
                              " · ",
                              point.quantity
                            ] })
                          ]
                        },
                        String(point.id)
                      );
                    });
                  })()
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid grid-cols-2 gap-2 p-3 max-h-52 overflow-auto",
                "data-ocid": "aid-points-list",
                children: loadingAid ? ["sk-ap1", "sk-ap2", "sk-ap3", "sk-ap4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 bg-muted/30" }, k)) : aidPointsList.length === 0 ? null : aidPointsList.map((point, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AidPointCard,
                  {
                    point,
                    lang: language,
                    index: i
                  },
                  String(point.id)
                ))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDetailModal,
          {
            alert: selectedAlert,
            onClose: () => setSelectedAlert(null),
            lang: language
          }
        )
      ]
    }
  );
}
export {
  DashboardPage as default
};
