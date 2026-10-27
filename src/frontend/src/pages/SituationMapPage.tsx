// Defender Platform — Version 12: Situation Map with Interactive MapLibre + Evacuation Routes — Build 2026-04-22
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
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  useCreateAidPoint,
  useListAidPoints,
  useListAlerts,
} from "@/hooks/useQueries";
import {
  Activity,
  AlertTriangle,
  Clock,
  Droplets,
  Home,
  Loader2,
  MapPin,
  Package,
  RefreshCw,
  Route,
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

// ─── Add Aid Point Modal ──────────────────────────────────────────────────────

interface AddAidPointModalProps {
  lngLat: { lng: number; lat: number } | null;
  onClose: () => void;
  lang: "pl" | "en";
}

function AddAidPointModal({ lngLat, onClose, lang }: AddAidPointModalProps) {
  const createAidPoint = useCreateAidPoint();
  const [aidType, setAidType] = useState<ResourceType>(ResourceType.food);
  const [quantity, setQuantity] = useState("1");
  const [contactInfo, setContactInfo] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!lngLat) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const qty = Number.parseInt(quantity, 10);
    if (!contactInfo.trim()) {
      setError(
        lang === "pl"
          ? "Dane kontaktowe są wymagane."
          : "Contact info is required.",
      );
      return;
    }
    if (Number.isNaN(qty) || qty < 1) {
      setError(
        lang === "pl"
          ? "Ilość musi być liczbą większą od 0."
          : "Quantity must be greater than 0.",
      );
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
      // Reset form and close
      setAidType(ResourceType.food);
      setQuantity("1");
      setContactInfo("");
      setDescription("");
      onClose();
    } catch {
      setError(
        lang === "pl"
          ? "Błąd podczas dodawania punktu. Spróbuj ponownie."
          : "Failed to add point. Please try again.",
      );
    }
  };

  return (
    <Dialog open={!!lngLat} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="bg-card border border-border max-w-md p-0 rounded-none"
        data-ocid="situation-add-aid-point-dialog"
      >
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2">
              <MapPin size={14} className="text-accent" />
              {lang === "pl" ? "Nowy Punkt Pomocy" : "New Aid Point"}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground h-7 w-7"
              aria-label="Zamknij"
              data-ocid="situation-add-point-close-button"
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
              data-ocid="situation-add-point-type-select"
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
              data-ocid="situation-add-point-quantity-input"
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
              data-ocid="situation-add-point-contact-input"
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
              data-ocid="situation-add-point-description-textarea"
            />
          </div>

          {/* Error */}
          {error && (
            <p
              className="font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2"
              data-ocid="situation-add-point-error-state"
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
              data-ocid="situation-add-point-submit-button"
            >
              {createAidPoint.isPending ? (
                <>
                  <Loader2 size={12} className="animate-spin mr-1.5" />
                  {lang === "pl" ? "Dodawanie..." : "Adding..."}
                </>
              ) : lang === "pl" ? (
                "Dodaj punkt"
              ) : (
                "Add point"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground"
              data-ocid="situation-add-point-cancel-button"
            >
              {lang === "pl" ? "Anuluj" : "Cancel"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Point Detail Panel ────────────────────────────────────────────────────────

function PointDetailPanel({
  point,
  onClose,
  lang,
}: { point: AidPointPublic; onClose: () => void; lang: "pl" | "en" }) {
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
          data-ocid="point-detail-close"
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
            Status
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
            {lang === "pl" ? "Kontakt" : "Contact"}
          </span>
          <p className="font-mono text-[10px] text-foreground leading-snug">
            {point.contactInfo || (lang === "pl" ? "Brak danych" : "No data")}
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
    refetch: refetchAid,
    isFetching: refreshingAid,
  } = useListAidPoints();

  const [activeFilters, setActiveFilters] = useState<Set<ResourceType>>(
    new Set(),
  );
  const [selectedPoint, setSelectedPoint] = useState<AidPointPublic | null>(
    null,
  );
  const [pendingMapClick, setPendingMapClick] = useState<{
    lng: number;
    lat: number;
  } | null>(null);
  const [evacuationRoutes, setEvacuationRoutes] = useState(false);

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
          {/* Evacuation routes toggle */}
          <button
            type="button"
            onClick={() => setEvacuationRoutes((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider border transition-smooth ${
              evacuationRoutes
                ? "bg-accent/10 border-accent/50 text-accent"
                : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground"
            }`}
            aria-pressed={evacuationRoutes}
            aria-label="Trasy ewakuacyjne"
            data-ocid="situation-evac-routes-toggle"
          >
            <Route size={10} strokeWidth={1.5} />
            Trasy ewakuacyjne
          </button>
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
        {/* Map click hint */}
        <span className="font-mono text-[9px] text-muted-foreground/50 flex items-center gap-1 ml-2">
          <MapPin size={8} className="text-accent/50" />
          {lang === "pl"
            ? "Kliknij mapę → dodaj punkt"
            : "Click map → add point"}
        </span>
      </div>

      {/* ── Map + Sidebar ────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">
        {/* Map area */}
        <div
          className="flex-1 min-h-0"
          style={{ position: "relative", minHeight: 0, overflow: "hidden" }}
          data-ocid="situation-map-canvas"
        >
          <MapView
            aidPoints={aidPoints}
            activeFilters={activeFilters}
            selectedPointId={selectedPoint?.id ?? null}
            onSelectPoint={setSelectedPoint}
            onMapClick={setPendingMapClick}
            evacuationRoutes={evacuationRoutes}
            height="100%"
            showClusters={true}
            useSeedData={true}
          />

          {/* Legend overlay */}
          <div
            className="absolute bottom-3 left-3 bg-card/90 border border-border p-2 space-y-1.5 backdrop-blur-sm z-10"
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

          {/* Add Point hint */}
          <div className="border-b border-border px-3 py-2 bg-accent/5">
            <p className="font-mono text-[9px] text-accent/80 flex items-center gap-1.5">
              <MapPin size={9} className="text-accent" />
              {lang === "pl"
                ? "Kliknij na mapie aby dodać nowy punkt pomocy"
                : "Click on map to add a new aid point"}
            </p>
          </div>

          {/* Active Alerts */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-border shrink-0">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">
              {lang === "pl" ? "Aktywne Alerty" : "Active Alerts"}
            </span>
            {!loadingAlerts && (
              <Badge
                className={`rounded-none font-mono text-[9px] ${activeAlerts.length > 0 ? "bg-destructive/20 text-accent border border-destructive/40" : "bg-primary/20 text-primary border border-primary/40"}`}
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

      {/* ── Add Aid Point Modal ──────────────────────────────── */}
      <AddAidPointModal
        lngLat={pendingMapClick}
        onClose={() => setPendingMapClick(null)}
        lang={lang}
      />
    </div>
  );
}
