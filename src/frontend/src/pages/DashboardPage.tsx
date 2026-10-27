// Defender Platform — Version 17: Dashboard with Alerts + Map + Aid Point Creation + Temporal Lock — Build 2026-04-23
import type { AidPointPublic, AlertPublic } from "@/backend.d";
import {
  AlertSeverity,
  AlertStatus,
  AlertType,
  ResourceType,
  Variant_exhausted_available_limited,
} from "@/backend.d";
import MapView from "@/components/MapView";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateAidPoint,
  useIsNewAccount,
  useListAidPoints,
  useListAlerts,
} from "@/hooks/useQueries";
import { useTranslation } from "@/hooks/useTranslation";
import {
  Activity,
  AlertTriangle,
  Clock,
  Droplets,
  Home,
  Loader2,
  Lock,
  MapPin,
  Package,
  Plus,
  RefreshCw,
  Route,
  Shield,
  Skull,
  Stethoscope,
  Utensils,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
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
  { label: string; labelPl: string; color: string; icon: React.ReactNode }
> = {
  [ResourceType.food]: {
    label: "Food",
    labelPl: "Żywność",
    color: "text-chart-3",
    icon: <Utensils size={12} strokeWidth={1.5} className="text-chart-3" />,
  },
  [ResourceType.water]: {
    label: "Water",
    labelPl: "Woda",
    color: "text-blue-400",
    icon: <Droplets size={12} strokeWidth={1.5} className="text-blue-400" />,
  },
  [ResourceType.shelter]: {
    label: "Shelter",
    labelPl: "Schronienie",
    color: "text-primary",
    icon: <Home size={12} strokeWidth={1.5} className="text-primary" />,
  },
};

const aidStatusConfig: Record<
  Variant_exhausted_available_limited,
  { labelPl: string; dot: string }
> = {
  [Variant_exhausted_available_limited.available]: {
    labelPl: "Dostępny",
    dot: "bg-primary",
  },
  [Variant_exhausted_available_limited.limited]: {
    labelPl: "Ograniczony",
    dot: "bg-chart-3",
  },
  [Variant_exhausted_available_limited.exhausted]: {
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

// ─── Add Aid Point Modal ─────────────────────────────────────────────────────

interface AddPointModalProps {
  lngLat: { lng: number; lat: number } | null;
  onClose: () => void;
}

function AddAidPointModal({ lngLat, onClose }: AddPointModalProps) {
  const createAidPoint = useCreateAidPoint();
  const [aidType, setAidType] = useState<ResourceType>(ResourceType.food);
  const [quantity, setQuantity] = useState("1");
  const [contactInfo, setContactInfo] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Reset all form fields each time the modal opens (lngLat becomes non-null)
  useEffect(() => {
    if (lngLat) {
      setAidType(ResourceType.food);
      setQuantity("1");
      setContactInfo("");
      setDescription("");
      setError(null);
    }
  }, [lngLat]);

  if (!lngLat) return null;

  const handleSubmit = async (e: React.FormEvent) => {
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
        contactInfo: contactInfo.trim(),
      });
      onClose();
    } catch {
      setError("Błąd podczas dodawania punktu. Spróbuj ponownie.");
    }
  };

  return (
    <Dialog open={!!lngLat} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="bg-card border border-border max-w-md p-0 rounded-none"
        data-ocid="add-aid-point-dialog"
      >
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2">
              <MapPin size={14} className="text-accent" />
              Nowy Punkt Pomocy
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground h-7 w-7"
              aria-label="Zamknij"
              data-ocid="add-point-close-button"
            >
              <X size={14} />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          {/* Coordinates */}
          <p className="font-mono text-[11px] text-muted-foreground flex items-center gap-1.5">
            <MapPin size={10} className="text-accent" />📍{" "}
            {lngLat.lat.toFixed(4)}, {lngLat.lng.toFixed(4)}
          </p>

          {/* Typ pomocy */}
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Typ pomocy
            </Label>
            <select
              value={aidType}
              onChange={(e) => setAidType(e.target.value as ResourceType)}
              className="w-full bg-background border border-input px-3 py-2 font-mono text-xs text-foreground focus:outline-none focus:border-accent/50 transition-smooth appearance-none"
              data-ocid="add-point-type-select"
            >
              <option value={ResourceType.food}>Jedzenie</option>
              <option value={ResourceType.water}>Woda</option>
              <option value={ResourceType.shelter}>Schronienie</option>
            </select>
          </div>

          {/* Ilość */}
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Ilość
            </Label>
            <Input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none"
              placeholder="np. 100"
              data-ocid="add-point-quantity-input"
            />
          </div>

          {/* Dane kontaktowe */}
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Dane kontaktowe <span className="text-accent">*</span>
            </Label>
            <Input
              type="text"
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
              className="font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none"
              placeholder="tel. / adres / osoba kontaktowa"
              data-ocid="add-point-contact-input"
            />
          </div>

          {/* Opis */}
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Opis{" "}
              <span className="text-muted-foreground/50">(opcjonalnie)</span>
            </Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none resize-none"
              placeholder="Dodatkowe informacje..."
              rows={2}
              data-ocid="add-point-description-textarea"
            />
          </div>

          {/* Error */}
          {error && (
            <p
              className="font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2"
              data-ocid="add-point-error-state"
            >
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <Button
              type="submit"
              disabled={createAidPoint.isPending}
              className="flex-1 font-mono text-xs uppercase tracking-widest rounded-none bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="add-point-submit-button"
            >
              {createAidPoint.isPending ? (
                <>
                  <Loader2 size={12} className="animate-spin mr-1.5" />
                  Dodawanie...
                </>
              ) : (
                "Dodaj punkt"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground"
              data-ocid="add-point-cancel-button"
            >
              Anuluj
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Alert Detail Modal ──────────────────────────────────────────────────────

function AlertDetailModal({
  alert,
  onClose,
  lang,
}: { alert: AlertPublic | null; onClose: () => void; lang: "pl" | "en" }) {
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
  const { data: isNewAccount } = useIsNewAccount();

  const [selectedAlert, setSelectedAlert] = useState<AlertPublic | null>(null);
  const [selectedMapPoint, setSelectedMapPoint] =
    useState<AidPointPublic | null>(null);
  const [pendingMapClick, setPendingMapClick] = useState<{
    lng: number;
    lat: number;
  } | null>(null);
  const [evacuationRoutes, setEvacuationRoutes] = useState(false);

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
            <div className="flex items-center gap-2">
              {!loadingAlerts && (
                <Badge
                  className={`rounded-none font-mono text-[10px] ${activeAlerts.length > 0 ? "bg-destructive/20 text-accent border border-destructive/40" : "bg-primary/20 text-primary border border-primary/40"}`}
                >
                  {activeAlerts.length}
                </Badge>
              )}
              <div className="relative group">
                <Button
                  size="sm"
                  disabled={!!isNewAccount}
                  className="rounded-none font-mono text-[9px] uppercase tracking-widest h-6 px-2 bg-primary/10 text-primary border border-primary/40 hover:bg-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                  data-ocid="create-alert-button"
                  aria-label="Utwórz alert"
                >
                  {isNewAccount ? <Lock size={9} /> : <Plus size={9} />}
                  Utwórz alert
                </Button>
                {isNewAccount && (
                  <div className="absolute right-0 top-8 z-10 hidden group-hover:flex bg-card border border-border shadow-lg p-2 w-56">
                    <p className="font-mono text-[10px] text-muted-foreground leading-relaxed">
                      Konto musi mieć minimum 7 dni aby tworzyć alerty
                    </p>
                  </div>
                )}
              </div>
            </div>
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
                        className={`shrink-0 rounded-none font-mono text-[10px] tracking-wider ${severityConfig[alert.severity].classes}`}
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

        {/* Interactive Map Panel */}
        <div
          className="elevated-card flex flex-col"
          style={{ minHeight: "380px" }}
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              {language === "pl" ? "Mapa Punktów Pomocy" : "Aid Points Map"}
            </span>
            <div className="flex items-center gap-2">
              {/* Evacuation routes toggle */}
              <button
                type="button"
                onClick={() => setEvacuationRoutes((v) => !v)}
                className={`flex items-center gap-1.5 px-2 py-1 font-mono text-[9px] uppercase tracking-wider border transition-smooth ${
                  evacuationRoutes
                    ? "bg-accent/10 border-accent/50 text-accent"
                    : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground"
                }`}
                aria-label="Trasy ewakuacyjne"
                data-ocid="dashboard-evac-routes-toggle"
              >
                <Route size={10} strokeWidth={1.5} />
                Trasy ewakuacyjne
              </button>
              {!loadingAid && (
                <div className="flex items-center gap-2">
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
          </div>

          {/* Map — explicit pixel height so MapLibre renders correctly */}
          {loadingAid ? (
            <div
              className="flex items-center justify-center"
              style={{ height: "340px" }}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 border border-primary border-t-transparent rounded-full animate-spin" />
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                  {language === "pl" ? "Ładowanie..." : "Loading..."}
                </span>
              </div>
            </div>
          ) : (
            <div
              style={{ height: "340px", position: "relative", flex: "none" }}
            >
              <MapView
                aidPoints={aidPointsList}
                selectedPointId={selectedMapPoint?.id ?? null}
                onSelectPoint={setSelectedMapPoint}
                onMapClick={setPendingMapClick}
                evacuationRoutes={evacuationRoutes}
                height="100%"
                showClusters={true}
                useSeedData={true}
                data-ocid="dashboard-map"
              />
            </div>
          )}

          {/* Hint bar */}
          {!loadingAid && !pendingMapClick && (
            <div className="border-t border-border px-4 py-1.5 shrink-0">
              <p className="font-mono text-[9px] text-muted-foreground/60 flex items-center gap-1">
                <MapPin size={8} className="text-accent/60" />
                {language === "pl"
                  ? "Kliknij na mapie aby dodać punkt pomocy"
                  : "Click on map to add an aid point"}
              </p>
            </div>
          )}

          {/* Selected point info */}
          <AnimatePresence>
            {selectedMapPoint && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="border-t border-border px-4 py-2.5 flex items-center justify-between gap-3"
                data-ocid="dashboard-selected-point"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {aidTypeConfig[selectedMapPoint.aidType].icon}
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-wider ${aidTypeConfig[selectedMapPoint.aidType].color} truncate`}
                  >
                    {aidTypeConfig[selectedMapPoint.aidType].labelPl}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground truncate">
                    — {selectedMapPoint.quantity}
                  </span>
                  <div
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${aidStatusConfig[selectedMapPoint.status].dot}`}
                  />
                  <span className="font-mono text-[9px] text-muted-foreground">
                    {aidStatusConfig[selectedMapPoint.status].labelPl}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMapPoint(null)}
                  className="text-muted-foreground hover:text-foreground transition-smooth shrink-0"
                  aria-label="Zamknij"
                >
                  <X size={12} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Alert Detail Modal ───────────────────────────────── */}
      <AlertDetailModal
        alert={selectedAlert}
        onClose={() => setSelectedAlert(null)}
        lang={language}
      />

      {/* ── Add Aid Point Modal ──────────────────────────────── */}
      <AddAidPointModal
        lngLat={pendingMapClick}
        onClose={() => setPendingMapClick(null)}
      />
    </div>
  );
}
