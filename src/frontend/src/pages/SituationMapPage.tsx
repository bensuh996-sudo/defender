import type { AidPointPublic, AlertPublic } from "@/backend.d";
import {
  AlertSeverity,
  AlertStatus,
  AlertType,
  ResourceType,
  Variant_exhausted_available_limited,
} from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useListAidPoints, useListAlerts } from "@/hooks/useQueries";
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

// ─── Config ──────────────────────────────────────────────────────────────────

const RESOURCE_FILTERS = [
  {
    type: ResourceType.food,
    labelEn: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    border: "border-chart-3/50",
    bg: "bg-chart-3/10",
  },
  {
    type: ResourceType.water,
    labelEn: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    border: "border-blue-400/50",
    bg: "bg-blue-400/10",
  },
  {
    type: ResourceType.shelter,
    labelEn: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    border: "border-primary/50",
    bg: "bg-primary/10",
  },
] as const;

const aidTypeConfig: Record<
  ResourceType,
  {
    labelEn: string;
    labelPl: string;
    color: string;
    bg: string;
    border: string;
    icon: React.ReactNode;
  }
> = {
  [ResourceType.food]: {
    labelEn: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    bg: "bg-chart-3/15",
    border: "border-chart-3/50",
    icon: <Utensils size={13} strokeWidth={1.5} className="text-chart-3" />,
  },
  [ResourceType.water]: {
    labelEn: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    bg: "bg-blue-400/15",
    border: "border-blue-400/50",
    icon: <Droplets size={13} strokeWidth={1.5} className="text-blue-400" />,
  },
  [ResourceType.shelter]: {
    labelEn: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    bg: "bg-primary/15",
    border: "border-primary/50",
    icon: <Home size={13} strokeWidth={1.5} className="text-primary" />,
  },
};

const statusConfig: Record<
  Variant_exhausted_available_limited,
  { labelEn: string; labelPl: string; dot: string }
> = {
  [Variant_exhausted_available_limited.available]: {
    labelEn: "Available",
    labelPl: "Dostępny",
    dot: "bg-primary",
  },
  [Variant_exhausted_available_limited.limited]: {
    labelEn: "Limited",
    labelPl: "Ograniczony",
    dot: "bg-chart-3",
  },
  [Variant_exhausted_available_limited.exhausted]: {
    labelEn: "Exhausted",
    labelPl: "Wyczerpany",
    dot: "bg-destructive",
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
  const props = { size: 12, strokeWidth: 1.5 };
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

// ─── Map Canvas ───────────────────────────────────────────────────────────────

function MapCanvas({
  aidPoints,
  alerts,
  activeFilters,
  selectedPoint,
  onSelectPoint,
  lang,
}: {
  aidPoints: AidPointPublic[];
  alerts: AlertPublic[];
  activeFilters: Set<ResourceType>;
  selectedPoint: AidPointPublic | null;
  onSelectPoint: (p: AidPointPublic | null) => void;
  lang: "pl" | "en";
}) {
  const filtered = aidPoints.filter(
    (p) => activeFilters.size === 0 || activeFilters.has(p.aidType),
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

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-muted/5"
      style={{
        backgroundImage:
          "linear-gradient(oklch(0.55 0.18 142 / 0.06) 1px, transparent 1px), linear-gradient(90deg, oklch(0.55 0.18 142 / 0.06) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
      data-ocid="situation-map-canvas"
    >
      {/* Corner labels */}
      <span className="absolute top-2 left-2 font-mono text-[9px] text-muted-foreground/40 uppercase">
        N
      </span>
      <span className="absolute bottom-2 left-2 font-mono text-[9px] text-muted-foreground/40 uppercase">
        S
      </span>
      <span className="absolute top-2 right-2 font-mono text-[9px] text-muted-foreground/40 uppercase">
        E
      </span>
      <span className="absolute bottom-2 right-2 font-mono text-[9px] text-muted-foreground/40 uppercase">
        W
      </span>

      {/* Alert zone overlays */}
      {activeAlerts.slice(0, 4).map((alert, i) => {
        const seed = i / (activeAlerts.length || 1);
        return (
          <motion.div
            key={String(alert.id)}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="absolute rounded-full border border-destructive/30 bg-destructive/5 pointer-events-none"
            style={{
              width: 80 + i * 20,
              height: 80 + i * 20,
              left: `${20 + seed * 55}%`,
              top: `${15 + seed * 50}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        );
      })}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <MapPin size={32} className="text-muted-foreground opacity-20" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            {lang === "pl" ? "Brak punktów pomocy" : "No aid points"}
          </span>
        </div>
      )}

      {/* Aid point markers */}
      <AnimatePresence>
        {filtered.map((point, idx) => {
          const xPct = ((point.lng - minLng) / rangeLng) * 80 + 10;
          const yPct = ((maxLat - point.lat) / rangeLat) * 75 + 8;
          const cfg = aidTypeConfig[point.aidType];
          const sCfg = statusConfig[point.status];
          const isSelected = selectedPoint?.id === point.id;

          return (
            <motion.button
              key={String(point.id)}
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: isSelected ? 1.3 : 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: idx * 0.05, type: "spring", stiffness: 300 }}
              className={`absolute flex items-center justify-center w-8 h-8 border-2 ${cfg.border} ${cfg.bg} -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-smooth hover:scale-125 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary z-10 ${isSelected ? "ring-1 ring-primary z-20" : ""}`}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectPoint(isSelected ? null : point);
              }}
              aria-label={`${lang === "pl" ? cfg.labelPl : cfg.labelEn} · ${point.quantity}`}
              data-ocid={`map-marker-${point.id}`}
            >
              {cfg.icon}
              <div
                className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${sCfg.dot} border-2 border-background`}
              />
              {/* Tooltip */}
              {!isSelected && (
                <div className="absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 bg-card border border-border px-2 py-1 font-mono text-[9px] text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none z-30 min-w-max">
                  {lang === "pl" ? cfg.labelPl : cfg.labelEn} · {point.quantity}
                </div>
              )}
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// ─── Point Detail Panel ────────────────────────────────────────────────────────

function PointDetailPanel({
  point,
  onClose,
  lang,
}: {
  point: AidPointPublic;
  onClose: () => void;
  lang: "pl" | "en";
}) {
  const cfg = aidTypeConfig[point.aidType];
  const sCfg = statusConfig[point.status];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className={`border ${cfg.border} ${cfg.bg} p-3 space-y-2`}
      data-ocid="point-detail-panel"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {cfg.icon}
          <span
            className={`font-mono text-xs font-bold uppercase tracking-wider ${cfg.color}`}
          >
            {lang === "pl" ? cfg.labelPl : cfg.labelEn}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-smooth"
          aria-label="Close"
        >
          <X size={13} />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="space-y-0.5">
          <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider">
            {lang === "pl" ? "Ilość" : "Quantity"}
          </span>
          <p className="font-mono text-xs text-foreground flex items-center gap-1">
            <Package size={9} className="text-muted-foreground" />
            {point.quantity}
          </p>
        </div>
        <div className="space-y-0.5">
          <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider">
            {lang === "pl" ? "Status" : "Status"}
          </span>
          <p className="font-mono text-xs flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${sCfg.dot}`} />
            <span className="text-foreground">
              {lang === "pl" ? sCfg.labelPl : sCfg.labelEn}
            </span>
          </p>
        </div>
        <div className="space-y-0.5 col-span-2">
          <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider">
            {lang === "pl" ? "Współrzędne" : "Coordinates"}
          </span>
          <p className="font-mono text-[10px] text-muted-foreground flex items-center gap-1">
            <MapPin size={9} />
            {point.lat.toFixed(4)}, {point.lng.toFixed(4)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SituationMapPage() {
  const { language } = useLanguage();
  const lang = language as "pl" | "en";

  const {
    data: rawAlerts,
    isLoading: loadingAlerts,
    isFetching: refreshingAlerts,
    refetch: refetchAlerts,
  } = useListAlerts();

  const {
    data: rawAidPoints,
    isLoading: loadingAid,
    isFetching: refreshingAid,
    refetch: refetchAid,
  } = useListAidPoints();

  const [activeFilters, setActiveFilters] = useState<Set<ResourceType>>(
    new Set(),
  );
  const [selectedPoint, setSelectedPoint] = useState<AidPointPublic | null>(
    null,
  );

  const alerts = [...(rawAlerts ?? [])].sort((a, b) =>
    Number(b.timestamp - a.timestamp),
  );
  const aidPoints: AidPointPublic[] = rawAidPoints ?? [];
  const activeAlerts = alerts.filter((a) => a.status === AlertStatus.active);
  const refreshing = refreshingAlerts || refreshingAid;

  function toggleFilter(type: ResourceType) {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  }

  const filteredCount =
    activeFilters.size === 0
      ? aidPoints.length
      : aidPoints.filter((p) => activeFilters.has(p.aidType)).length;

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      data-ocid="situation-map-page"
    >
      {/* ── Page Header ──────────────────────────────────────── */}
      <div className="bg-card border-b border-border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
        <div className="flex items-start gap-3">
          <MapPin
            size={18}
            className="text-primary mt-0.5 shrink-0"
            strokeWidth={1.5}
          />
          <div>
            <h1 className="font-display font-bold text-base tracking-widest uppercase text-foreground">
              {lang === "pl" ? "Mapa Sytuacyjna" : "Situation Map"}
            </h1>
            <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
              {lang === "pl"
                ? "Punkty kryzysowe · Weryfikowane przez AI · Aktualizowane przez społeczność"
                : "Real-time crisis points · AI-verified · Community updated"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1">
            <Activity size={11} className="text-primary" />
            <span className="font-mono text-[9px] text-primary uppercase tracking-widest">
              LIVE
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              refetchAlerts();
              refetchAid();
            }}
            disabled={refreshing}
            className="text-muted-foreground hover:text-foreground p-1.5 disabled:opacity-40 transition-smooth border border-border hover:border-primary/40"
            aria-label={lang === "pl" ? "Odśwież" : "Refresh"}
            data-ocid="map-refresh-button"
          >
            <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* ── Filter Bar ──────────────────────────────────────── */}
      <div
        className="bg-card border-b border-border px-4 py-2 flex items-center gap-2 flex-wrap shrink-0"
        data-ocid="map-filter-bar"
      >
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mr-1">
          {lang === "pl" ? "Filtr" : "Filter"}:
        </span>
        {RESOURCE_FILTERS.map((f) => {
          const isActive = activeFilters.has(f.type);
          const count = aidPoints.filter((p) => p.aidType === f.type).length;
          return (
            <button
              key={f.type}
              type="button"
              onClick={() => toggleFilter(f.type)}
              className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border transition-smooth ${
                isActive
                  ? `${f.bg} ${f.border} ${f.color}`
                  : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground/40"
              }`}
              data-ocid={`filter-${f.type}`}
            >
              {f.type === ResourceType.food && (
                <Utensils size={10} strokeWidth={1.5} />
              )}
              {f.type === ResourceType.water && (
                <Droplets size={10} strokeWidth={1.5} />
              )}
              {f.type === ResourceType.shelter && (
                <Home size={10} strokeWidth={1.5} />
              )}
              {lang === "pl" ? f.labelPl : f.labelEn}
              <span className="opacity-60">({count})</span>
            </button>
          );
        })}
        {activeFilters.size > 0 && (
          <button
            type="button"
            onClick={() => setActiveFilters(new Set())}
            className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-smooth ml-1"
            data-ocid="filter-clear"
          >
            <X size={10} />
            {lang === "pl" ? "Wyczyść" : "Clear"}
          </button>
        )}
        <span className="ml-auto font-mono text-[10px] text-muted-foreground">
          {filteredCount} {lang === "pl" ? "punktów" : "points"}
        </span>
      </div>

      {/* ── Map + Sidebar ────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map area */}
        <div className="flex-1 relative overflow-hidden">
          {loadingAid ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted/5">
              <div className="w-8 h-8 border border-primary border-t-transparent rounded-full animate-spin" />
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                {lang === "pl" ? "Ładowanie mapy..." : "Loading map..."}
              </span>
            </div>
          ) : (
            <MapCanvas
              aidPoints={aidPoints}
              alerts={alerts}
              activeFilters={activeFilters}
              selectedPoint={selectedPoint}
              onSelectPoint={setSelectedPoint}
              lang={lang}
            />
          )}

          {/* Legend */}
          <div
            className="absolute bottom-3 left-3 bg-card/90 border border-border p-2 space-y-1.5 backdrop-blur-sm"
            data-ocid="map-legend"
          >
            <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest block mb-1">
              {lang === "pl" ? "Legenda" : "Legend"}
            </span>
            {RESOURCE_FILTERS.map((f) => (
              <div key={f.type} className="flex items-center gap-1.5">
                {f.type === ResourceType.food && (
                  <Utensils
                    size={10}
                    strokeWidth={1.5}
                    className="text-chart-3"
                  />
                )}
                {f.type === ResourceType.water && (
                  <Droplets
                    size={10}
                    strokeWidth={1.5}
                    className="text-blue-400"
                  />
                )}
                {f.type === ResourceType.shelter && (
                  <Home size={10} strokeWidth={1.5} className="text-primary" />
                )}
                <span className={`font-mono text-[9px] uppercase ${f.color}`}>
                  {lang === "pl" ? f.labelPl : f.labelEn}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-1.5 pt-0.5 border-t border-border mt-0.5">
              <div className="w-3 h-3 rounded-full border border-destructive/50 bg-destructive/10" />
              <span className="font-mono text-[9px] text-muted-foreground uppercase">
                {lang === "pl" ? "Strefa zagrożenia" : "Threat zone"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 pt-0.5 border-t border-border mt-0.5">
              {[
                {
                  dot: "bg-primary",
                  label: lang === "pl" ? "Dost." : "Avail.",
                },
                { dot: "bg-chart-3", label: lang === "pl" ? "Ogr." : "Lim." },
                {
                  dot: "bg-destructive",
                  label: lang === "pl" ? "Wycz." : "Exh.",
                },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  <span className="font-mono text-[9px] text-muted-foreground">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div
          className="w-72 border-l border-border bg-card flex flex-col overflow-hidden shrink-0 hidden lg:flex"
          data-ocid="map-sidebar"
        >
          {/* Selected Point Detail */}
          <div className="border-b border-border p-3">
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest block mb-2">
              {lang === "pl" ? "Wybrany punkt" : "Selected Point"}
            </span>
            <AnimatePresence mode="wait">
              {selectedPoint ? (
                <PointDetailPanel
                  key={String(selectedPoint.id)}
                  point={selectedPoint}
                  onClose={() => setSelectedPoint(null)}
                  lang={lang}
                />
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-[10px] text-muted-foreground italic"
                >
                  {lang === "pl"
                    ? "Kliknij marker na mapie"
                    : "Click a marker on the map"}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Active Alerts */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-border shrink-0">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">
              {lang === "pl" ? "Aktywne Alerty" : "Active Alerts"}
            </span>
            {!loadingAlerts && (
              <Badge
                className={`rounded-none font-mono text-[9px] ${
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
            className="flex-1 overflow-auto divide-y divide-border"
            data-ocid="map-alerts-list"
          >
            {loadingAlerts ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-5 h-5 border border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : activeAlerts.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-8 gap-2"
                data-ocid="map-alerts-empty"
              >
                <Shield size={22} className="text-primary opacity-30" />
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest text-center">
                  {lang === "pl"
                    ? "Brak aktywnych alertów"
                    : "No active alerts"}
                </p>
              </div>
            ) : (
              activeAlerts.map((alert, i) => (
                <motion.div
                  key={String(alert.id)}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.04 }}
                  className="px-3 py-2.5 space-y-1"
                  data-ocid={`map-alert-row-${alert.id}`}
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      {alertTypeIcon(alert.alertType)}
                      <span className="font-mono text-[10px] font-bold text-foreground truncate">
                        {alert.title}
                      </span>
                    </div>
                    <Badge
                      className={`shrink-0 rounded-none font-mono text-[8px] tracking-wider ${severityConfig[alert.severity].classes}`}
                    >
                      {severityConfig[alert.severity].label}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-mono text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <MapPin size={8} />
                      {alert.location}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Clock size={8} />
                      {timeAgo(alert.timestamp, lang)}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
