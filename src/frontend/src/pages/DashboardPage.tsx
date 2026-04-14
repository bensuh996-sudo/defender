import type { AidPointPublic, AlertPublic } from "@/backend.d";
import {
  AlertSeverity,
  AlertStatus,
  AlertType,
  ResourceType,
  Variant_exhausted_available_limited,
} from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useListAidPoints, useListAlerts } from "@/hooks/useQueries";
import { useTranslation } from "@/hooks/useTranslation";
import {
  Activity,
  AlertTriangle,
  Clock,
  Droplets,
  Home,
  MapPin,
  Package,
  RefreshCw,
  Shield,
  Skull,
  Stethoscope,
  Utensils,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Config ─────────────────────────────────────────────────────────────────

type CrisisLevel = "CRITICAL" | "ALERT" | "STABLE";

function deriveCrisisLevel(alerts: AlertPublic[]): CrisisLevel {
  const active = alerts.filter((a) => a.status === AlertStatus.active);
  if (active.some((a) => a.severity === AlertSeverity.critical))
    return "CRITICAL";
  if (active.some((a) => a.severity === AlertSeverity.high)) return "ALERT";
  return "STABLE";
}

const crisisLevelConfig: Record<
  CrisisLevel,
  { label: string; labelPl: string; className: string; dot: string }
> = {
  CRITICAL: {
    label: "CRITICAL",
    labelPl: "KRYTYCZNY",
    className: "bg-destructive/20 text-accent border border-destructive/50",
    dot: "bg-destructive alert-pulse",
  },
  ALERT: {
    label: "ALERT",
    labelPl: "ALERT",
    className: "bg-chart-3/20 text-chart-3 border border-chart-3/50",
    dot: "bg-chart-3",
  },
  STABLE: {
    label: "STABLE",
    labelPl: "STABILNY",
    className: "bg-primary/20 text-primary border border-primary/50",
    dot: "bg-primary",
  },
};

const severityConfig: Record<
  AlertSeverity,
  { label: string; classes: string }
> = {
  [AlertSeverity.critical]: {
    label: "CRITICAL",
    classes:
      "bg-destructive/20 text-accent border border-destructive/40 alert-pulse",
  },
  [AlertSeverity.high]: {
    label: "HIGH",
    classes: "bg-chart-3/20 text-chart-3 border border-chart-3/40",
  },
  [AlertSeverity.medium]: {
    label: "MEDIUM",
    classes: "bg-chart-3/10 text-chart-3 border border-chart-3/20",
  },
  [AlertSeverity.low]: {
    label: "LOW",
    classes: "bg-muted/40 text-muted-foreground border border-border",
  },
};

function alertTypeIcon(type: AlertType) {
  const props = { size: 13, strokeWidth: 1.5 };
  switch (type) {
    case AlertType.threat:
      return <Skull {...props} className="text-accent" />;
    case AlertType.food:
      return <Utensils {...props} className="text-chart-3" />;
    case AlertType.water:
      return <Droplets {...props} className="text-blue-400" />;
    case AlertType.shelter:
      return <Home {...props} className="text-primary" />;
    case AlertType.medical:
      return <Stethoscope {...props} className="text-chart-4" />;
    default:
      return <AlertTriangle {...props} className="text-muted-foreground" />;
  }
}

const aidTypeConfig: Record<
  ResourceType,
  {
    label: string;
    labelPl: string;
    color: string;
    bg: string;
    border: string;
    icon: React.ReactNode;
  }
> = {
  [ResourceType.food]: {
    label: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    border: "border-chart-3/40",
    icon: <Utensils size={12} strokeWidth={1.5} className="text-chart-3" />,
  },
  [ResourceType.water]: {
    label: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/40",
    icon: <Droplets size={12} strokeWidth={1.5} className="text-blue-400" />,
  },
  [ResourceType.shelter]: {
    label: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/40",
    icon: <Home size={12} strokeWidth={1.5} className="text-primary" />,
  },
};

const aidStatusConfig: Record<
  Variant_exhausted_available_limited,
  { label: string; labelPl: string; dot: string }
> = {
  [Variant_exhausted_available_limited.available]: {
    label: "Available",
    labelPl: "Dostępny",
    dot: "bg-primary",
  },
  [Variant_exhausted_available_limited.limited]: {
    label: "Limited",
    labelPl: "Ograniczony",
    dot: "bg-chart-3",
  },
  [Variant_exhausted_available_limited.exhausted]: {
    label: "Exhausted",
    labelPl: "Wyczerpany",
    dot: "bg-destructive",
  },
};

// ─── Time helpers ────────────────────────────────────────────────────────────

function timeAgo(ts: bigint, lang: "pl" | "en"): string {
  const ms = Number(ts) / 1_000_000;
  const diff = Date.now() - ms;
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return lang === "pl" ? `${secs}s temu` : `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return lang === "pl" ? `${mins}min temu` : `${mins}min ago`;
  const hrs = Math.floor(mins / 60);
  return lang === "pl" ? `${hrs}h temu` : `${hrs}h ago`;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function AlertDetailModal({
  alert,
  onClose,
  lang,
}: {
  alert: AlertPublic | null;
  onClose: () => void;
  lang: "pl" | "en";
}) {
  if (!alert) return null;
  const sev = severityConfig[alert.severity];
  return (
    <Dialog open={!!alert} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="bg-card border border-border max-w-md p-0 rounded-none"
        data-ocid="alert-detail-modal"
      >
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground">
              {lang === "pl" ? "Szczegóły Alertu" : "Alert Details"}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground h-7 w-7"
              aria-label="Close"
              data-ocid="modal-close"
            >
              <X size={14} />
            </Button>
          </div>
        </DialogHeader>
        <div className="px-5 py-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-mono text-base font-bold text-foreground leading-snug">
              {alert.title}
            </h2>
            <Badge
              className={`shrink-0 rounded-none font-mono text-[10px] tracking-widest ${sev.classes}`}
            >
              {sev.label}
            </Badge>
          </div>

          <p className="font-mono text-xs text-muted-foreground leading-relaxed">
            {alert.description}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              {
                label: lang === "pl" ? "Typ" : "Type",
                value: alert.alertType,
                icon: alertTypeIcon(alert.alertType),
              },
              {
                label: lang === "pl" ? "Lokalizacja" : "Location",
                value: alert.location,
                icon: <MapPin size={12} className="text-muted-foreground" />,
              },
              {
                label: lang === "pl" ? "Źródło" : "Source",
                value: alert.source,
                icon: <Shield size={12} className="text-muted-foreground" />,
              },
              {
                label: lang === "pl" ? "Czas" : "Time",
                value: timeAgo(alert.timestamp, lang),
                icon: <Clock size={12} className="text-muted-foreground" />,
              },
            ].map(({ label, value, icon }) => (
              <div
                key={label}
                className="bg-muted/20 border border-border p-2 space-y-1"
              >
                <div className="flex items-center gap-1">
                  {icon}
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                    {label}
                  </span>
                </div>
                <p className="font-mono text-xs text-foreground truncate uppercase">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AlertSkeleton() {
  return (
    <div className="px-4 py-3 space-y-2 border-b border-border">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1.5 flex-1 min-w-0">
          <Skeleton className="h-3 w-3/4 bg-muted/50" />
          <Skeleton className="h-2.5 w-1/2 bg-muted/30" />
        </div>
        <Skeleton className="h-4 w-16 bg-muted/30 shrink-0" />
      </div>
    </div>
  );
}

function AidPointCard({
  point,
  lang,
  index,
}: {
  point: AidPointPublic;
  lang: "pl" | "en";
  index: number;
}) {
  const typeCfg = aidTypeConfig[point.aidType];
  const statusCfg = aidStatusConfig[point.status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.06 }}
      className={`border ${typeCfg.border} ${typeCfg.bg} p-3 space-y-2`}
      data-ocid={`aid-point-${point.id}`}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          {typeCfg.icon}
          <span
            className={`font-mono text-[10px] font-bold uppercase tracking-wider ${typeCfg.color}`}
          >
            {lang === "pl" ? typeCfg.labelPl : typeCfg.label}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
          <span className="font-mono text-[9px] text-muted-foreground uppercase">
            {lang === "pl" ? statusCfg.labelPl : statusCfg.label}
          </span>
        </div>
      </div>
      <div className="space-y-0.5">
        <div className="flex items-center gap-1">
          <Package size={9} className="text-muted-foreground shrink-0" />
          <span className="font-mono text-[10px] text-foreground truncate">
            {point.quantity}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin size={9} className="text-muted-foreground shrink-0" />
          <span className="font-mono text-[9px] text-muted-foreground truncate">
            {point.lat.toFixed(2)}, {point.lng.toFixed(2)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { t, language } = useTranslation();
  const {
    data: rawAlerts,
    isLoading: loadingAlerts,
    isFetching: refreshingAlerts,
    refetch: refetchAlerts,
    dataUpdatedAt: alertsUpdatedAt,
  } = useListAlerts();
  const {
    data: aidPoints,
    isLoading: loadingAid,
    isFetching: refreshingAid,
    refetch: refetchAid,
  } = useListAidPoints();

  const [selectedAlert, setSelectedAlert] = useState<AlertPublic | null>(null);

  const alerts = [...(rawAlerts ?? [])].sort((a, b) =>
    Number(b.timestamp - a.timestamp),
  );
  const aidPointsList: AidPointPublic[] = aidPoints ?? [];

  const refreshing = refreshingAlerts || refreshingAid;
  const lastRefresh = alertsUpdatedAt ? new Date(alertsUpdatedAt) : new Date();

  const handleRefresh = () => {
    refetchAlerts();
    refetchAid();
  };

  const activeAlerts = alerts.filter((a) => a.status === AlertStatus.active);
  const crisisLevel = deriveCrisisLevel(alerts);
  const crisis = crisisLevelConfig[crisisLevel];
  const openRequests = alerts.filter(
    (a) => a.status === AlertStatus.active && a.alertType !== AlertType.threat,
  ).length;

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  return (
    <div
      className="p-4 space-y-4 h-full overflow-auto"
      data-ocid="dashboard-page"
    >
      {/* ── Status Header ───────────────────────────────────── */}
      <div
        className="elevated-card px-4 py-3 flex items-center justify-between gap-3"
        data-ocid="crisis-status-bar"
      >
        <div className="flex items-center gap-3">
          <Shield size={16} className="text-accent shrink-0" />
          <h1 className="font-display font-bold text-lg tracking-wider uppercase text-foreground">
            {t("dashboard_title")}
          </h1>
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-center">
          <div className={`w-2 h-2 rounded-full ${crisis.dot}`} />
          <Badge
            className={`font-mono text-xs tracking-widest px-3 py-0.5 rounded-none ${crisis.className}`}
            data-ocid="crisis-level-badge"
          >
            {language === "pl" ? crisis.labelPl : crisis.label}
          </Badge>
          {crisisLevel === "CRITICAL" && (
            <Badge
              className="font-mono text-[10px] bg-destructive/10 text-accent border border-destructive/40 rounded-none alert-pulse"
              data-ocid="critical-alert-badge"
            >
              {activeAlerts.length} {language === "pl" ? "ALERTÓW" : "ALERTS"}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
            <Clock size={10} />
            {formatTime(lastRefresh)}
          </span>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="text-muted-foreground hover:text-foreground p-1 disabled:opacity-40 transition-smooth"
            aria-label={language === "pl" ? "Odśwież" : "Refresh"}
            data-ocid="refresh-button"
          >
            <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />
          </button>
          <div className="flex items-center gap-1">
            <Activity size={11} className="text-primary" />
            <span className="font-mono text-[9px] text-primary uppercase tracking-widest">
              LIVE
            </span>
          </div>
        </div>
      </div>

      {/* ── Stats Bar ───────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3" data-ocid="stats-bar">
        {[
          {
            label: t("active_alerts"),
            value: loadingAlerts ? "—" : String(activeAlerts.length),
            icon: AlertTriangle,
            color: "text-accent",
            ocid: "stat-active-alerts",
          },
          {
            label: language === "pl" ? "Punkty Pomocy" : "Aid Points",
            value: loadingAid ? "—" : String(aidPointsList.length),
            icon: MapPin,
            color: "text-primary",
            ocid: "stat-aid-points",
          },
          {
            label: language === "pl" ? "Otwarte Zgłoszenia" : "Open Requests",
            value: loadingAlerts ? "—" : String(openRequests),
            icon: Package,
            color: "text-chart-3",
            ocid: "stat-open-requests",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="elevated-card p-3 space-y-1"
            data-ocid={stat.ocid}
          >
            <div className="flex items-center justify-between">
              <stat.icon size={13} className={stat.color} />
              <span
                className={`font-mono text-2xl font-bold leading-none ${stat.color}`}
              >
                {stat.value}
              </span>
            </div>
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider leading-snug">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── Main grid ───────────────────────────────────────── */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Active Alerts panel */}
        <div className="elevated-card flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              {t("active_alerts")}
            </span>
            {!loadingAlerts && (
              <Badge
                className={`rounded-none font-mono text-[10px] ${
                  activeAlerts.length > 0
                    ? "bg-destructive/20 text-accent border border-destructive/40"
                    : "bg-primary/20 text-primary border border-primary/40"
                }`}
              >
                {activeAlerts.length}
              </Badge>
            )}
          </div>
          <div
            className="divide-y divide-border max-h-80 overflow-auto"
            data-ocid="alerts-list"
          >
            {loadingAlerts ? (
              (["sk-a1", "sk-a2", "sk-a3", "sk-a4"] as const).map((k) => (
                <AlertSkeleton key={k} />
              ))
            ) : activeAlerts.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-10 gap-2"
                data-ocid="alerts-empty"
              >
                <Shield size={28} className="text-primary opacity-40" />
                <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  {language === "pl"
                    ? "Brak aktywnych alertów"
                    : "No active alerts"}
                </p>
              </div>
            ) : (
              <AnimatePresence>
                {activeAlerts.map((alert, i) => (
                  <motion.button
                    key={String(alert.id)}
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                    className="w-full text-left px-4 py-3 hover:bg-muted/20 transition-smooth"
                    onClick={() => setSelectedAlert(alert)}
                    data-ocid={`alert-row-${alert.id}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {alertTypeIcon(alert.alertType)}
                          <p className="font-mono text-xs font-bold text-foreground truncate">
                            {alert.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                            <Clock size={9} />
                            {timeAgo(alert.timestamp, language)}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                            <MapPin size={9} />
                            {alert.location}
                          </span>
                        </div>
                      </div>
                      <Badge
                        className={`shrink-0 rounded-none font-mono text-[10px] tracking-wider ${
                          severityConfig[alert.severity].classes
                        }`}
                      >
                        {severityConfig[alert.severity].label}
                      </Badge>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Aid Points Grid Map */}
        <div className="elevated-card flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              {language === "pl" ? "Punkty Pomocy" : "Aid Points"}
            </span>
            {!loadingAid && (
              <div className="flex items-center gap-1.5">
                {[
                  ResourceType.food,
                  ResourceType.water,
                  ResourceType.shelter,
                ].map((type) => {
                  const cfg = aidTypeConfig[type];
                  const count = aidPointsList.filter(
                    (p) => p.aidType === type,
                  ).length;
                  return (
                    <span
                      key={type}
                      className={`font-mono text-[9px] ${cfg.color} flex items-center gap-0.5`}
                    >
                      {cfg.icon}
                      {count}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Visual grid/SVG map */}
          <div
            className="relative bg-muted/10 overflow-hidden"
            style={{
              height: "200px",
              backgroundImage:
                "linear-gradient(oklch(0.55 0.18 142 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(0.55 0.18 142 / 0.07) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            data-ocid="aid-map-area"
          >
            {loadingAid ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 border border-primary border-t-transparent rounded-full animate-spin" />
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                    {t("loading")}
                  </span>
                </div>
              </div>
            ) : aidPointsList.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <MapPin
                  size={24}
                  className="text-muted-foreground opacity-30"
                />
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                  {language === "pl" ? "Brak punktów" : "No aid points"}
                </span>
              </div>
            ) : (
              <>
                {/* Coordinate axis labels */}
                <div className="absolute top-1 left-2 font-mono text-[8px] text-muted-foreground/50">
                  N
                </div>
                <div className="absolute bottom-1 left-2 font-mono text-[8px] text-muted-foreground/50">
                  S
                </div>
                {/* Plot aid points by normalized lat/lng */}
                {(() => {
                  const lats = aidPointsList.map((p) => p.lat);
                  const lngs = aidPointsList.map((p) => p.lng);
                  const minLat = Math.min(...lats);
                  const maxLat = Math.max(...lats);
                  const minLng = Math.min(...lngs);
                  const maxLng = Math.max(...lngs);
                  const rangeOrOne = (v: number) => (v === 0 ? 1 : v);

                  return aidPointsList.map((point, idx) => {
                    const xPct =
                      ((point.lng - minLng) / rangeOrOne(maxLng - minLng)) *
                        80 +
                      10;
                    const yPct =
                      ((maxLat - point.lat) / rangeOrOne(maxLat - minLat)) *
                        70 +
                      10;
                    const cfg = aidTypeConfig[point.aidType];
                    const sCfg = aidStatusConfig[point.status];
                    return (
                      <motion.div
                        key={String(point.id)}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          delay: idx * 0.08,
                          type: "spring",
                          stiffness: 300,
                        }}
                        className={`absolute flex items-center justify-center w-7 h-7 border ${cfg.border} ${cfg.bg} -translate-x-1/2 -translate-y-1/2 group cursor-default`}
                        style={{ left: `${xPct}%`, top: `${yPct}%` }}
                        title={`${point.quantity} · ${cfg.label}`}
                        data-ocid={`aid-marker-${point.id}`}
                      >
                        {cfg.icon}
                        <div
                          className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${sCfg.dot} border border-background`}
                        />
                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-card border border-border px-2 py-1 font-mono text-[9px] text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none z-10">
                          {cfg.label} · {point.quantity}
                        </div>
                      </motion.div>
                    );
                  });
                })()}
              </>
            )}
          </div>

          {/* Aid points card grid */}
          <div
            className="grid grid-cols-2 gap-2 p-3 max-h-52 overflow-auto"
            data-ocid="aid-points-list"
          >
            {loadingAid
              ? (["sk-ap1", "sk-ap2", "sk-ap3", "sk-ap4"] as const).map((k) => (
                  <Skeleton key={k} className="h-16 bg-muted/30" />
                ))
              : aidPointsList.length === 0
                ? null
                : aidPointsList.map((point, i) => (
                    <AidPointCard
                      key={String(point.id)}
                      point={point}
                      lang={language}
                      index={i}
                    />
                  ))}
          </div>
        </div>
      </div>

      {/* ── Alert Detail Modal ───────────────────────────────── */}
      <AlertDetailModal
        alert={selectedAlert}
        onClose={() => setSelectedAlert(null)}
        lang={language}
      />
    </div>
  );
}
