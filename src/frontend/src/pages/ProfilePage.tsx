// Defender Platform — Version 18: User Profile (Stage 1 + Stage 2) — Build 2026-04-23
import { FlagSeverity, ReputationTier } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@/contexts/UserContext";
import {
  AnomalyPattern,
  type AnomalyReportPublic,
  AnomalySeverity,
  AnomalyStatus,
  type EndorsementPublic,
  type VerifiedApplicationPublic,
  VerifiedApplicationStatus,
  useAnalyzeActivityPatterns,
  useApproveVerified,
  useEndorseUser,
  useFlagUser,
  useGetAnomalyReports,
  useGetPendingVerifiedApplications,
  useIsNewAccount,
  useListInfoPosts,
  useListResources,
  useMyEndorsements,
  useMyEndorsementsGiven,
  useMyFlags,
  useMyProfile,
  useMyReputationLog,
  useRejectVerified,
  useRequestVerified,
  useResolveAnomalyReport,
} from "@/hooks/useQueries";
import { useTranslation } from "@/hooks/useTranslation";
import {
  Activity,
  AlertTriangle,
  Award,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Flag,
  Loader2,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ── Config ────────────────────────────────────────────────────────────────────

const VERIFIED_SCORE_THRESHOLD = 700;
const ENDORSEMENTS_REQUIRED = 2;

const TIER_CONFIG: Record<
  ReputationTier | "verified",
  {
    label_pl: string;
    label_en: string;
    color: string;
    borderColor: string;
    barColor: string;
    min: number;
    max: number;
  }
> = {
  [ReputationTier.bronze]: {
    label_pl: "Brązowy",
    label_en: "Bronze",
    color: "text-[oklch(0.65_0.06_55)]",
    borderColor: "border-[oklch(0.65_0.06_55)]",
    barColor: "bg-[oklch(0.65_0.06_55)]",
    min: 0,
    max: 100,
  },
  [ReputationTier.silver]: {
    label_pl: "Srebrny",
    label_en: "Silver",
    color: "text-muted-foreground",
    borderColor: "border-muted-foreground",
    barColor: "bg-muted-foreground",
    min: 100,
    max: 500,
  },
  [ReputationTier.gold]: {
    label_pl: "Złoty",
    label_en: "Gold",
    color: "text-yellow-400",
    borderColor: "border-yellow-400",
    barColor: "bg-yellow-400",
    min: 500,
    max: 700,
  },
  verified: {
    label_pl: "Zweryfikowany",
    label_en: "Verified",
    color: "text-cyan-400",
    borderColor: "border-cyan-400",
    barColor: "bg-cyan-400",
    min: 700,
    max: 1000,
  },
};

const ANOMALY_PATTERN_LABELS: Record<AnomalyPattern, string> = {
  [AnomalyPattern.massSubmission]: "Masowe zgłoszenia",
  [AnomalyPattern.identicalContent]: "Identyczne treści",
  [AnomalyPattern.simultaneousActivation]: "Jednoczesna aktywacja",
  [AnomalyPattern.coordinatedAttack]: "Skoordynowany atak",
};

const ANOMALY_SEVERITY_CONFIG: Record<
  AnomalySeverity,
  { label: string; color: string; border: string; bg: string }
> = {
  [AnomalySeverity.low]: {
    label: "LOW",
    color: "text-primary",
    border: "border-primary/40",
    bg: "bg-primary/10",
  },
  [AnomalySeverity.medium]: {
    label: "MEDIUM",
    color: "text-chart-3",
    border: "border-chart-3/40",
    bg: "bg-chart-3/10",
  },
  [AnomalySeverity.high]: {
    label: "HIGH",
    color: "text-accent",
    border: "border-accent/40",
    bg: "bg-accent/10",
  },
  [AnomalySeverity.critical]: {
    label: "CRITICAL",
    color: "text-destructive",
    border: "border-destructive/40",
    bg: "bg-destructive/10",
  },
};

const ANOMALY_STATUS_CONFIG: Record<
  AnomalyStatus,
  { label: string; color: string; border: string }
> = {
  [AnomalyStatus.open]: {
    label: "OTWARTE",
    color: "text-destructive",
    border: "border-destructive/40",
  },
  [AnomalyStatus.investigating]: {
    label: "W TRAKCIE",
    color: "text-chart-3",
    border: "border-chart-3/40",
  },
  [AnomalyStatus.resolved]: {
    label: "ROZWIĄZANE",
    color: "text-primary",
    border: "border-primary/40",
  },
};

const FLAG_STATUS_CONFIG = {
  pending: {
    label_pl: "Oczekujące",
    label_en: "Pending",
    color: "text-chart-3",
    border: "border-chart-3/40",
  },
  confirmed: {
    label_pl: "Potwierdzone",
    label_en: "Confirmed",
    color: "text-destructive",
    border: "border-destructive/40",
  },
  overturned: {
    label_pl: "Odwołane",
    label_en: "Overturned",
    color: "text-primary",
    border: "border-primary/40",
  },
} as const;

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(ts: bigint, locale: string): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(locale === "pl" ? "pl-PL" : "en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatDateShort(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function truncatePrincipal(p: string): string {
  if (p.length <= 20) return p;
  return `${p.slice(0, 12)}...${p.slice(-6)}`;
}

function unlockDate(createdAt: bigint): string {
  const ms = Number(createdAt / 1_000_000n) + 7 * 24 * 60 * 60 * 1000;
  return new Date(ms).toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function isGoldOrVerified(tier: ReputationTier | string): boolean {
  return tier === ReputationTier.gold || tier === "verified";
}

function isVerifiedTier(tier: ReputationTier | string): boolean {
  return tier === "verified";
}

// ── VERIFIED Badge component ──────────────────────────────────────────────────

function VerifiedBadge({ size = "sm" }: { size?: "xs" | "sm" | "md" }) {
  const sizeClasses = {
    xs: "text-[9px] px-1.5 py-0.5 gap-0.5",
    sm: "text-[10px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-1 gap-1.5",
  };
  return (
    <span
      className={`inline-flex items-center font-mono uppercase tracking-widest font-bold border rounded-none border-cyan-400/60 bg-cyan-400/10 text-cyan-400 ${sizeClasses[size]}`}
    >
      <ShieldCheck size={size === "xs" ? 9 : size === "sm" ? 10 : 12} />
      VERIFIED
    </span>
  );
}

// ── Flag Dialog ───────────────────────────────────────────────────────────────

interface FlagDialogProps {
  open: boolean;
  onClose: () => void;
  targetPrincipal: string;
}

function FlagDialog({ open, onClose, targetPrincipal }: FlagDialogProps) {
  const flagUser = useFlagUser();
  const [reason, setReason] = useState("");
  const [severity, setSeverity] = useState<FlagSeverity>(FlagSeverity.medium);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!reason.trim()) {
      setError("Powód zgłoszenia jest wymagany.");
      return;
    }
    if (!confirmed) {
      setError("Musisz potwierdzić ostrzeżenie o ryzyku utraty punktów.");
      return;
    }
    try {
      const { Principal } = await import("@icp-sdk/core/principal");
      const targetId = Principal.fromText(targetPrincipal);
      await flagUser.mutateAsync({ targetId, reason: reason.trim(), severity });
      toast.success(
        "Zgłoszenie złożone. Pamiętaj — fałszywe zgłoszenia skutkują utratą -10 pkt reputacji.",
        { duration: 5000 },
      );
      setReason("");
      setSeverity(FlagSeverity.medium);
      setConfirmed(false);
      onClose();
    } catch {
      setError("Błąd podczas składania zgłoszenia. Spróbuj ponownie.");
    }
  };

  const severityOptions: { value: FlagSeverity; label_pl: string }[] = [
    { value: FlagSeverity.low, label_pl: "Niski" },
    { value: FlagSeverity.medium, label_pl: "Średni" },
    { value: FlagSeverity.high, label_pl: "Wysoki" },
  ];

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="bg-card border border-border max-w-md p-0 rounded-none"
        data-ocid="flag-user-dialog"
      >
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2">
              <Flag size={14} className="text-accent" />
              Zgłoś użytkownika
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground h-7 w-7"
              aria-label="Zamknij"
              data-ocid="flag-dialog-close-button"
            >
              <X size={14} />
            </Button>
          </div>
          <p className="font-mono text-[10px] text-muted-foreground mt-1">
            {truncatePrincipal(targetPrincipal)}
          </p>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Powód zgłoszenia <span className="text-accent">*</span>
            </Label>
            <Textarea
              value={reason}
              onChange={(e) => setReason(e.target.value.slice(0, 500))}
              className="font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none resize-none"
              placeholder="Opisz powód zgłoszenia (max 500 znaków)..."
              rows={3}
              data-ocid="flag-reason-textarea"
            />
            <p className="font-mono text-[9px] text-muted-foreground text-right">
              {reason.length}/500
            </p>
          </div>
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Poziom zagrożenia
            </Label>
            <div className="flex gap-2">
              {severityOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSeverity(opt.value)}
                  className={`flex-1 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-smooth ${
                    severity === opt.value
                      ? "bg-accent/10 border-accent text-accent"
                      : "border-border text-muted-foreground hover:border-muted-foreground/60 hover:text-foreground"
                  }`}
                  data-ocid={`flag-severity-${opt.value}`}
                >
                  {opt.label_pl}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-destructive/10 border border-destructive/30">
            <Checkbox
              id="flag-confirm"
              checked={confirmed}
              onCheckedChange={(v) => setConfirmed(!!v)}
              className="mt-0.5 shrink-0 rounded-none border-destructive/50 data-[state=checked]:bg-destructive data-[state=checked]:border-destructive"
              data-ocid="flag-confirm-checkbox"
            />
            <label
              htmlFor="flag-confirm"
              className="font-mono text-[10px] text-muted-foreground leading-relaxed cursor-pointer"
            >
              Rozumiem, że fałszywe zgłoszenia skutkują utratą{" "}
              <span className="text-accent font-bold">-10 pkt reputacji</span>.
              Zgłaszam w dobrej wierze.
            </label>
          </div>
          {error && (
            <p
              className="font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2"
              data-ocid="flag-error-state"
            >
              {error}
            </p>
          )}
          <div className="flex gap-2 pt-1">
            <Button
              type="submit"
              disabled={flagUser.isPending}
              className="flex-1 font-mono text-xs uppercase tracking-widest rounded-none bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="flag-submit-button"
            >
              {flagUser.isPending ? "Wysyłanie..." : "Złóż zgłoszenie"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground"
              data-ocid="flag-cancel-button"
            >
              Anuluj
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Endorse Dialog ────────────────────────────────────────────────────────────

interface EndorseDialogProps {
  open: boolean;
  onClose: () => void;
  targetPrincipal: string;
  targetUsername: string;
  targetTier: string;
  targetScore: number;
}

function EndorseDialog({
  open,
  onClose,
  targetPrincipal,
  targetUsername,
  targetTier,
  targetScore,
}: EndorseDialogProps) {
  const endorseUser = useEndorseUser();
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await endorseUser.mutateAsync({
        targetId: targetPrincipal,
        message: message.trim(),
      });
      toast.success(
        `Poświadczenie dla ${targetUsername} zostało złożone. Wymaga on/ona łącznie ${ENDORSEMENTS_REQUIRED} poświadczeń od GOLD/VERIFIED.`,
        { duration: 6000 },
      );
      setMessage("");
      onClose();
    } catch {
      setError("Błąd podczas składania poświadczenia. Spróbuj ponownie.");
    }
  };

  const tierLabel = isVerifiedTier(targetTier)
    ? "VERIFIED"
    : targetTier.toUpperCase();

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="bg-card border border-cyan-400/30 max-w-md p-0 rounded-none"
        data-ocid="endorse-user-dialog"
      >
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2">
              <ShieldCheck size={14} className="text-cyan-400" />
              Poświadcz użytkownika
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground h-7 w-7"
              aria-label="Zamknij"
              data-ocid="endorse-dialog-close-button"
            >
              <X size={14} />
            </Button>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          {/* Target user info */}
          <div className="p-3 bg-cyan-400/5 border border-cyan-400/20 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-foreground">
                {targetUsername}
              </span>
              <span className="font-mono text-[10px] text-cyan-400 border border-cyan-400/40 px-1.5 py-0.5 uppercase">
                {tierLabel}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star size={10} className="text-accent" />
              <span className="font-mono text-[10px] text-muted-foreground">
                {targetScore} pkt reputacji
              </span>
            </div>
            <p className="font-mono text-[9px] text-muted-foreground">
              {truncatePrincipal(targetPrincipal)}
            </p>
          </div>
          {/* Info box */}
          <div className="p-3 bg-primary/5 border border-primary/20">
            <p className="font-mono text-[10px] text-foreground/80 leading-relaxed">
              Poświadczenie to Twoje osobiste świadectwo wiarygodności tego
              użytkownika. Wymaga{" "}
              <span className="text-cyan-400 font-bold">
                {ENDORSEMENTS_REQUIRED} poświadczeń
              </span>{" "}
              od użytkowników GOLD/VERIFIED, aby otrzymać status VERIFIED.
            </p>
          </div>
          {/* Message */}
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Krótki komentarz (opcjonalny, max 200 znaków)
            </Label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 200))}
              className="font-mono text-xs bg-background border-input focus:border-cyan-400/50 rounded-none resize-none"
              placeholder="Dlaczego poświadczasz tego użytkownika?"
              rows={2}
              data-ocid="endorse-message-textarea"
            />
            <p className="font-mono text-[9px] text-muted-foreground text-right">
              {message.length}/200
            </p>
          </div>
          {error && (
            <p
              className="font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2"
              data-ocid="endorse-error-state"
            >
              {error}
            </p>
          )}
          <div className="flex gap-2 pt-1">
            <Button
              type="submit"
              disabled={endorseUser.isPending}
              className="flex-1 font-mono text-xs uppercase tracking-widest rounded-none bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/40"
              data-ocid="endorse-confirm-button"
            >
              {endorseUser.isPending ? (
                <span className="flex items-center gap-1.5">
                  <Loader2 size={12} className="animate-spin" /> Wysyłanie...
                </span>
              ) : (
                "Złóż poświadczenie"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground"
              data-ocid="endorse-cancel-button"
            >
              Anuluj
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Anomaly Report Item ────────────────────────────────────────────────────────

function AnomalyReportItem({
  report,
  isVerified,
  idx,
}: {
  report: AnomalyReportPublic;
  isVerified: boolean;
  idx: number;
}) {
  const resolveReport = useResolveAnomalyReport();
  const [resolveOpen, setResolveOpen] = useState(false);
  const [resolutionText, setResolutionText] = useState("");

  const sevCfg = ANOMALY_SEVERITY_CONFIG[report.severity];
  const statusCfg = ANOMALY_STATUS_CONFIG[report.status];

  const handleResolve = async () => {
    if (!resolutionText.trim()) return;
    try {
      await resolveReport.mutateAsync({
        id: report.id,
        resolution: resolutionText.trim(),
      });
      toast.success("Raport oznaczony jako rozwiązany.");
      setResolveOpen(false);
      setResolutionText("");
    } catch {
      toast.error("Błąd podczas oznaczania raportu.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.05 }}
      className="border border-border p-3 space-y-2"
      data-ocid={`anomaly-report-item.${idx + 1}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-[10px] font-bold text-foreground uppercase tracking-wider">
            {ANOMALY_PATTERN_LABELS[report.patternType]}
          </span>
          <span
            className={`font-mono text-[9px] border px-1.5 py-0.5 ${sevCfg.color} ${sevCfg.border} ${sevCfg.bg}`}
          >
            {sevCfg.label}
          </span>
          <span
            className={`font-mono text-[9px] border px-1.5 py-0.5 ${statusCfg.color} ${statusCfg.border}`}
          >
            {statusCfg.label}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Users size={10} className="text-muted-foreground" />
          <span className="font-mono text-[9px] text-muted-foreground">
            {report.affectedPrincipals.length} principals
          </span>
        </div>
      </div>
      <p className="font-mono text-[10px] text-foreground/70 leading-relaxed">
        {report.details}
      </p>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <Clock size={9} className="text-muted-foreground" />
          <span className="font-mono text-[9px] text-muted-foreground">
            {formatDateShort(report.detectedAt)}
          </span>
        </div>
        {isVerified && report.status !== AnomalyStatus.resolved && (
          <div>
            {!resolveOpen ? (
              <Button
                size="sm"
                variant="outline"
                className="font-mono text-[9px] uppercase tracking-wider rounded-none border-primary/40 text-primary hover:bg-primary/10 h-6 px-2"
                onClick={() => setResolveOpen(true)}
                data-ocid={`anomaly-resolve-button.${idx + 1}`}
              >
                Oznacz jako rozwiązane
              </Button>
            ) : (
              <div className="flex gap-1 items-center">
                <input
                  value={resolutionText}
                  onChange={(e) =>
                    setResolutionText(e.target.value.slice(0, 200))
                  }
                  className="font-mono text-[10px] bg-background border border-border text-foreground px-2 h-6 w-36 focus:border-primary/50 outline-none"
                  placeholder="Notatka rozwiązania..."
                  data-ocid={`anomaly-resolution-input.${idx + 1}`}
                />
                <Button
                  size="sm"
                  className="rounded-none bg-primary/10 hover:bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] h-6 px-2"
                  onClick={handleResolve}
                  disabled={resolveReport.isPending || !resolutionText.trim()}
                  data-ocid={`anomaly-resolve-confirm-button.${idx + 1}`}
                >
                  {resolveReport.isPending ? (
                    <Loader2 size={10} className="animate-spin" />
                  ) : (
                    "OK"
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-none text-muted-foreground h-6 w-6 p-0"
                  onClick={() => setResolveOpen(false)}
                  data-ocid={`anomaly-resolve-cancel-button.${idx + 1}`}
                >
                  <X size={10} />
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      {report.resolution && (
        <p className="font-mono text-[9px] text-primary border-t border-border pt-1.5 mt-1">
          Rozwiązanie: {report.resolution}
        </p>
      )}
    </motion.div>
  );
}

// ── Verified Application Item ─────────────────────────────────────────────────

function VerifiedApplicationItem({
  app,
  idx,
}: {
  app: VerifiedApplicationPublic;
  idx: number;
}) {
  const approveVerified = useApproveVerified();
  const rejectVerified = useRejectVerified();
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const handleApprove = async () => {
    try {
      await approveVerified.mutateAsync(app.applicantId);
      toast.success("Wniosek VERIFIED zatwierdzony.");
    } catch {
      toast.error("Błąd podczas zatwierdzania.");
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) return;
    try {
      await rejectVerified.mutateAsync({
        applicantId: app.applicantId,
        reason: rejectReason.trim(),
      });
      toast.success("Wniosek odrzucony.");
      setRejectOpen(false);
      setRejectReason("");
    } catch {
      toast.error("Błąd podczas odrzucania.");
    }
  };

  return (
    <div
      className="border border-border p-3 space-y-2"
      data-ocid={`verified-app-item.${idx + 1}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] text-foreground break-all">
            {truncatePrincipal(app.applicantId)}
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="font-mono text-[9px] text-muted-foreground">
              Reputacja:{" "}
              <span className="text-accent">{app.reputationScore} pkt</span>
            </span>
            <span className="font-mono text-[9px] text-muted-foreground">
              Poświadczenia:{" "}
              <span className="text-cyan-400">
                {Number(app.endorsementsCount)}/{ENDORSEMENTS_REQUIRED}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Clock size={9} className="text-muted-foreground" />
            <span className="font-mono text-[9px] text-muted-foreground">
              Złożono: {formatDateShort(app.appliedAt)}
            </span>
          </div>
        </div>
        {app.status === VerifiedApplicationStatus.pending && (
          <div className="flex gap-1 shrink-0">
            {!rejectOpen ? (
              <>
                <Button
                  size="sm"
                  className="rounded-none bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 font-mono text-[9px] h-6 px-2"
                  onClick={handleApprove}
                  disabled={approveVerified.isPending}
                  data-ocid={`verified-app-approve-button.${idx + 1}`}
                >
                  {approveVerified.isPending ? (
                    <Loader2 size={10} className="animate-spin" />
                  ) : (
                    "Zatwierdź"
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-none border-destructive/40 text-accent hover:bg-destructive/10 font-mono text-[9px] h-6 px-2"
                  onClick={() => setRejectOpen(true)}
                  data-ocid={`verified-app-reject-open-button.${idx + 1}`}
                >
                  Odrzuć
                </Button>
              </>
            ) : (
              <div className="flex gap-1 items-center">
                <input
                  value={rejectReason}
                  onChange={(e) =>
                    setRejectReason(e.target.value.slice(0, 300))
                  }
                  className="font-mono text-[10px] bg-background border border-border text-foreground px-2 h-6 w-32 focus:border-destructive/50 outline-none"
                  placeholder="Powód odrzucenia..."
                  data-ocid={`verified-app-reject-reason-input.${idx + 1}`}
                />
                <Button
                  size="sm"
                  className="rounded-none bg-destructive/10 hover:bg-destructive/20 text-accent border border-destructive/40 font-mono text-[9px] h-6 px-2"
                  onClick={handleReject}
                  disabled={rejectVerified.isPending || !rejectReason.trim()}
                  data-ocid={`verified-app-reject-confirm-button.${idx + 1}`}
                >
                  {rejectVerified.isPending ? (
                    <Loader2 size={10} className="animate-spin" />
                  ) : (
                    "OK"
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-none text-muted-foreground h-6 w-6 p-0"
                  onClick={() => setRejectOpen(false)}
                >
                  <X size={10} />
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { t, language } = useTranslation();
  const { user: localUser } = useUser();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: resources } = useListResources();
  const { data: infoPosts } = useListInfoPosts();
  const { data: isNewRaw } = useIsNewAccount();
  const { data: repLog = [] } = useMyReputationLog();
  const { data: myFlags = [] } = useMyFlags();

  // Stage 2 hooks
  const { data: endorsementsReceived = [] } = useMyEndorsements();
  const { data: endorsementsGiven = [] } = useMyEndorsementsGiven();
  const { data: anomalyReports = [], refetch: refetchAnomalyReports } =
    useGetAnomalyReports();
  const { data: pendingVerifiedApps = [] } =
    useGetPendingVerifiedApplications();
  const analyzePatterns = useAnalyzeActivityPatterns();
  const requestVerified = useRequestVerified();

  const [flagDialogOpen, setFlagDialogOpen] = useState(false);
  const [endorseDialogOpen, setEndorseDialogOpen] = useState(false);
  const [threatSectionOpen, setThreatSectionOpen] = useState(false);
  const [verifiedAppSectionOpen, setVerifiedAppSectionOpen] = useState(false);
  // Simulate pending VERIFIED application (until backend tracks it)
  const [hasAppliedVerified, setHasAppliedVerified] = useState(false);

  const isNew = isNewRaw ?? false;

  const myPrincipalText = profile?.principal.toText();
  const myResourceCount =
    resources?.filter((r) => r.posterPrincipal.toText() === myPrincipalText)
      .length ?? 0;
  const myInfoPostCount =
    infoPosts?.filter((p) => p.authorPrincipal.toText() === myPrincipalText)
      .length ?? 0;

  if (profileLoading) {
    return (
      <div className="p-4 space-y-4" data-ocid="profile-page-loading">
        <Skeleton className="h-10 w-48 rounded-none bg-muted/30" />
        <Skeleton className="h-40 rounded-none bg-muted/30" />
        <div className="grid grid-cols-3 gap-2">
          {["s1", "s2", "s3"].map((id) => (
            <Skeleton key={id} className="h-24 rounded-none bg-muted/30" />
          ))}
        </div>
      </div>
    );
  }

  const reputationScore = profile
    ? Number(profile.reputationScore)
    : (localUser?.reputationScore ?? 0);
  const username = profile?.username ?? localUser?.username ?? "—";
  const principalText = profile
    ? profile.principal.toText()
    : (localUser?.principal ?? "—");
  const createdAt = profile?.createdAt;
  const tier: ReputationTier = profile?.tier ?? ReputationTier.bronze;
  const contributionCount = profile
    ? Number(profile.contributionCount)
    : myResourceCount + myInfoPostCount;

  // Stage 2 — determine effective display tier
  // (until backend returns "verified", we simulate it based on score)
  const isEffectivelyVerified =
    reputationScore >= VERIFIED_SCORE_THRESHOLD && isVerifiedTier(tier);
  const isGold = tier === ReputationTier.gold;
  const canSeeThreats = isGoldOrVerified(tier) || isGold;
  const canManageVerified = isEffectivelyVerified;

  const accountAgeDays = createdAt
    ? Math.floor(
        (Date.now() - Number(createdAt / 1_000_000n)) / (1000 * 60 * 60 * 24),
      )
    : null;

  // For progress bar: extend to VERIFIED threshold
  const isAtVerifiedThreshold =
    reputationScore >= VERIFIED_SCORE_THRESHOLD && !isEffectivelyVerified;
  const tierKey = isEffectivelyVerified ? "verified" : (tier as ReputationTier);
  const tierCfg = TIER_CONFIG[tierKey] ?? TIER_CONFIG[ReputationTier.bronze];

  // Progress within current tier
  const tierProgress = isEffectivelyVerified
    ? 100
    : tier === ReputationTier.gold
      ? Math.min(
          ((reputationScore - 500) / (VERIFIED_SCORE_THRESHOLD - 500)) * 100,
          100,
        )
      : Math.min(
          ((reputationScore - tierCfg.min) / (tierCfg.max - tierCfg.min)) * 100,
          100,
        );

  const pointsToNextTier = isEffectivelyVerified
    ? 0
    : tier === ReputationTier.gold
      ? Math.max(0, VERIFIED_SCORE_THRESHOLD - reputationScore)
      : tier === ReputationTier.silver
        ? Math.max(0, 500 - reputationScore)
        : Math.max(0, 100 - reputationScore);

  const nextTierLabel = isEffectivelyVerified
    ? null
    : tier === ReputationTier.gold
      ? "VERIFIED"
      : tier === ReputationTier.silver
        ? "ZŁOTY"
        : "SREBRNY";

  const stats = [
    {
      id: "contributions",
      icon: Award,
      value: contributionCount,
      label_pl: "Kontrybucje",
      label_en: "Contributions",
      color: "text-accent",
    },
    {
      id: "resources",
      icon: Package,
      value: myResourceCount,
      label_pl: "Zasoby",
      label_en: "Resources",
      color: "text-chart-3",
    },
    {
      id: "posts",
      icon: FileText,
      value: myInfoPostCount,
      label_pl: "Posty",
      label_en: "Posts",
      color: "text-primary",
    },
    {
      id: "flags-received",
      icon: Flag,
      value: myFlags.length,
      label_pl: "Zgłoszenia",
      label_en: "Flags",
      color: "text-destructive",
    },
  ];

  const handleRunAnalysis = async () => {
    try {
      await analyzePatterns.mutateAsync();
      toast.success("Analiza anomalii zakończona. Sprawdź wyniki poniżej.");
    } catch {
      toast.error("Błąd podczas analizy. Spróbuj ponownie.");
    }
  };

  const handleRequestVerified = async () => {
    try {
      await requestVerified.mutateAsync();
      setHasAppliedVerified(true);
      toast.success(
        "Wniosek o status VERIFIED złożony. Czekaj na poświadczenia od użytkowników GOLD/VERIFIED.",
        { duration: 7000 },
      );
    } catch {
      toast.error("Błąd podczas składania wniosku.");
    }
  };

  return (
    <div
      className="p-4 space-y-4 overflow-auto h-full"
      data-ocid="profile-page"
    >
      {/* Header */}
      <div className="border-b border-border pb-3 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-accent" />
          <h1 className="font-display font-bold text-lg tracking-wider uppercase text-foreground">
            {t("profile_title")}
          </h1>
          {isEffectivelyVerified && <VerifiedBadge size="sm" />}
        </div>
        <div className="flex items-center gap-2">
          {/* Endorse button — only shown to GOLD/VERIFIED (demo: always show) */}
          {(isGold || isEffectivelyVerified) && (
            <Button
              size="sm"
              variant="outline"
              className="rounded-none border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5"
              onClick={() => setEndorseDialogOpen(true)}
              data-ocid="endorse-user-open-modal-button"
            >
              <ShieldCheck size={11} />
              Poświadcz
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            className="rounded-none border-destructive/40 text-accent hover:bg-destructive/10 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5"
            onClick={() => setFlagDialogOpen(true)}
            data-ocid="flag-user-open-modal-button"
          >
            <Flag size={11} />
            Zgłoś użytkownika
          </Button>
        </div>
      </div>

      {/* NEW ACCOUNT badge + callout */}
      {isNew && createdAt && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-primary/40 bg-primary/10 p-4 space-y-2"
          data-ocid="new-account-callout"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="font-mono text-xs font-bold text-primary uppercase tracking-widest">
              NOWE KONTO
            </span>
            {accountAgeDays !== null && (
              <Badge className="rounded-none bg-primary/20 text-primary border border-primary/40 font-mono text-[9px]">
                {accountAgeDays} {accountAgeDays === 1 ? "dzień" : "dni"}
              </Badge>
            )}
          </div>
          <p className="font-mono text-[11px] text-foreground/80 leading-relaxed">
            Twoje konto ma mniej niż 7 dni. Nie możesz tworzyć alertów ani
            głosować na weryfikacje do{" "}
            <span className="text-primary font-bold">
              {unlockDate(createdAt)}
            </span>
            . Możesz czytać, pisać wiadomości i zgłaszać zasoby.
          </p>
        </motion.div>
      )}

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="elevated-card p-5"
        data-ocid="profile-card"
      >
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div
              className={`w-16 h-16 border flex items-center justify-center ${tierCfg.borderColor} bg-card ${isEffectivelyVerified ? "shadow-[0_0_12px_oklch(0.7_0.18_200/0.3)]" : ""}`}
            >
              <span
                className={`font-display font-bold text-2xl ${tierCfg.color}`}
              >
                {username.charAt(0).toUpperCase()}
              </span>
            </div>
            <div
              className={`absolute -bottom-1 -right-1 w-3 h-3 ${tierCfg.barColor} border border-background`}
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display font-bold text-xl text-foreground tracking-wider">
                    {username}
                  </h2>
                  {isNew && (
                    <Badge className="rounded-none bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] uppercase tracking-wider">
                      NOWE KONTO
                    </Badge>
                  )}
                  {isEffectivelyVerified && <VerifiedBadge size="xs" />}
                </div>
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
                  {truncatePrincipal(principalText)}
                </p>
              </div>
              {isEffectivelyVerified ? (
                <VerifiedBadge size="sm" />
              ) : (
                <Badge
                  className={`rounded-none font-mono text-[10px] border bg-transparent shrink-0 ${tierCfg.color} ${tierCfg.borderColor}`}
                >
                  {language === "pl" ? tierCfg.label_pl : tierCfg.label_en}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <div>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {t("reputation_score")}
                </p>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-accent" />
                  <span className="font-mono text-lg font-bold text-foreground">
                    {reputationScore}
                  </span>
                </div>
              </div>
              {accountAgeDays !== null && (
                <div className="border-l border-border pl-4">
                  <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                    Wiek konta
                  </p>
                  <div className="flex items-center gap-1">
                    <Clock size={11} className="text-muted-foreground" />
                    <span className="font-mono text-xs text-foreground">
                      {accountAgeDays} {accountAgeDays === 1 ? "dzień" : "dni"}
                    </span>
                  </div>
                </div>
              )}
              {createdAt !== undefined && (
                <div className="border-l border-border pl-4">
                  <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                    {t("joined")}
                  </p>
                  <div className="flex items-center gap-1">
                    <Clock size={11} className="text-muted-foreground" />
                    <span className="font-mono text-xs text-foreground">
                      {formatDate(createdAt, language)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tier progress bar — extended to VERIFIED */}
        <div className="mt-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
              {t("tier_label")} —{" "}
              {isEffectivelyVerified
                ? "VERIFIED"
                : language === "pl"
                  ? tierCfg.label_pl
                  : tierCfg.label_en}
            </span>
            <span
              className={`font-mono text-[10px] font-bold ${tierCfg.color}`}
            >
              {isEffectivelyVerified
                ? `${reputationScore} pts — VERIFIED`
                : nextTierLabel
                  ? `${reputationScore} / ${tier === ReputationTier.gold ? VERIFIED_SCORE_THRESHOLD : tierCfg.max} — ${pointsToNextTier} do ${nextTierLabel}`
                  : `${reputationScore} pts`}
            </span>
          </div>
          <div className="h-1.5 bg-muted border border-border overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${tierProgress}%` }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className={`h-full ${tierCfg.barColor} ${isEffectivelyVerified ? "shadow-[0_0_6px_oklch(0.7_0.18_200/0.5)]" : ""}`}
            />
          </div>
          <div className="flex justify-between font-mono text-[9px] text-muted-foreground">
            <span>BRONZE (0)</span>
            <span>SILVER (100)</span>
            <span>GOLD (500)</span>
            <span className="text-cyan-400">VERIFIED (700)</span>
          </div>
        </div>
      </motion.div>

      {/* VERIFIED application panel */}
      {isAtVerifiedThreshold && !isEffectivelyVerified && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-cyan-400/40 bg-cyan-400/5 p-4 space-y-3"
          data-ocid="verified-application-panel"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-cyan-400" />
            <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Wymagana weryfikacja VERIFIED
            </span>
          </div>
          <p className="font-mono text-[11px] text-foreground/80 leading-relaxed">
            Masz{" "}
            <span className="text-cyan-400 font-bold">
              {reputationScore} pkt
            </span>{" "}
            — osiągnąłeś próg <span className="font-bold">700 pkt</span>. Aby
            uzyskać status VERIFIED potrzebujesz{" "}
            <span className="text-cyan-400 font-bold">
              {ENDORSEMENTS_REQUIRED} poświadczeń
            </span>{" "}
            od użytkowników GOLD/VERIFIED oraz ręcznej akceptacji.
          </p>
          {/* Endorsements progress */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {(["slot-a", "slot-b"] as const)
                .slice(0, ENDORSEMENTS_REQUIRED)
                .map((slotKey, i) => (
                  <div
                    key={slotKey}
                    className={`w-5 h-5 border flex items-center justify-center ${
                      i < endorsementsReceived.length
                        ? "border-cyan-400 bg-cyan-400/20"
                        : "border-border"
                    }`}
                  >
                    {i < endorsementsReceived.length && (
                      <CheckCircle size={10} className="text-cyan-400" />
                    )}
                  </div>
                ))}
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">
              {endorsementsReceived.length}/{ENDORSEMENTS_REQUIRED} poświadczeń
            </span>
          </div>
          {hasAppliedVerified ? (
            <div
              className="flex items-center gap-2 p-2 border border-chart-3/40 bg-chart-3/10"
              data-ocid="verified-application-status"
            >
              <Loader2 size={12} className="text-chart-3 animate-spin" />
              <span className="font-mono text-[10px] text-chart-3 uppercase tracking-wider">
                Wniosek w toku — oczekuje na poświadczenie
              </span>
            </div>
          ) : (
            <Button
              className="rounded-none bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 font-mono text-xs uppercase tracking-widest w-full sm:w-auto"
              onClick={handleRequestVerified}
              disabled={requestVerified.isPending}
              data-ocid="request-verified-button"
            >
              {requestVerified.isPending ? (
                <span className="flex items-center gap-1.5">
                  <Loader2 size={12} className="animate-spin" />
                  Wysyłanie...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={12} />
                  Złóż wniosek o VERIFIED
                </span>
              )}
            </Button>
          )}
        </motion.div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07 }}
            className="elevated-card p-3 text-center space-y-1"
            data-ocid={`stat-${stat.id}`}
          >
            <stat.icon size={16} className={`${stat.color} mx-auto`} />
            <p className={`font-mono text-xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
            <p className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider">
              {language === "pl" ? stat.label_pl : stat.label_en}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Endorsements Received */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="elevated-card"
        data-ocid="endorsements-received-section"
      >
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
          <ShieldCheck size={13} className="text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
            Otrzymane poświadczenia
          </span>
          <Badge className="rounded-none bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 font-mono text-[9px] ml-auto">
            {endorsementsReceived.length}/{ENDORSEMENTS_REQUIRED} do VERIFIED
          </Badge>
        </div>
        {endorsementsReceived.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-8 gap-2"
            data-ocid="endorsements-received-empty-state"
          >
            <ShieldCheck size={24} className="text-muted-foreground/30" />
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
              Brak poświadczeń — poproś użytkowników GOLD/VERIFIED
            </p>
          </div>
        ) : (
          <div
            className="divide-y divide-border"
            data-ocid="endorsements-received-list"
          >
            {endorsementsReceived.map((e: EndorsementPublic, idx: number) => (
              <div
                key={e.id.toString()}
                className="px-4 py-3 space-y-1"
                data-ocid={`endorsement-received-item.${idx + 1}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-foreground">
                    {truncatePrincipal(e.endorserId)}
                  </span>
                  <span className="font-mono text-[9px] uppercase border px-1.5 py-0.5 border-cyan-400/40 text-cyan-400">
                    {e.endorserTier.toUpperCase()}
                  </span>
                </div>
                {e.message && (
                  <p className="font-mono text-[10px] text-foreground/70 italic">
                    "{e.message}"
                  </p>
                )}
                <div className="flex items-center gap-1">
                  <Clock size={9} className="text-muted-foreground" />
                  <span className="font-mono text-[9px] text-muted-foreground">
                    {formatDateShort(e.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Endorsements Given */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="elevated-card"
        data-ocid="endorsements-given-section"
      >
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
          <Award size={13} className="text-chart-3" />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
            Wydane poświadczenia
          </span>
          <Badge className="rounded-none bg-muted/40 text-muted-foreground border border-border font-mono text-[9px] ml-auto">
            {endorsementsGiven.length}
          </Badge>
        </div>
        {endorsementsGiven.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-6 gap-2"
            data-ocid="endorsements-given-empty-state"
          >
            <Award size={20} className="text-muted-foreground/30" />
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
              Nie wydano jeszcze żadnych poświadczeń
            </p>
          </div>
        ) : (
          <div
            className="divide-y divide-border"
            data-ocid="endorsements-given-list"
          >
            {endorsementsGiven.map((e: EndorsementPublic, idx: number) => (
              <div
                key={e.id.toString()}
                className="px-4 py-2.5 space-y-1"
                data-ocid={`endorsement-given-item.${idx + 1}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-foreground">
                    {truncatePrincipal(e.endorseeId)}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock size={9} className="text-muted-foreground" />
                    <span className="font-mono text-[9px] text-muted-foreground">
                      {formatDateShort(e.timestamp)}
                    </span>
                  </div>
                </div>
                {e.message && (
                  <p className="font-mono text-[10px] text-foreground/60 italic">
                    "{e.message}"
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Reputation transaction log */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="elevated-card"
        data-ocid="reputation-log-section"
      >
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
          <Star size={13} className="text-accent" />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
            Historia reputacji
          </span>
          <Badge className="rounded-none bg-muted/40 text-muted-foreground border border-border font-mono text-[9px] ml-auto">
            {repLog.length} wpisów
          </Badge>
        </div>
        {repLog.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-8 gap-2"
            data-ocid="reputation-log-empty-state"
          >
            <Star size={24} className="text-muted-foreground/30" />
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
              Brak historii reputacji
            </p>
          </div>
        ) : (
          <div
            className="max-h-56 overflow-y-auto divide-y divide-border"
            data-ocid="reputation-log-list"
          >
            {[...repLog]
              .sort((a, b) => Number(b.timestamp - a.timestamp))
              .map((entry, idx) => {
                const amount = Number(entry.amount);
                const isPositive = amount >= 0;
                return (
                  <motion.div
                    key={entry.id.toString()}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-muted/10 transition-smooth"
                    data-ocid={`rep-log-item.${idx + 1}`}
                  >
                    <div
                      className={`mt-0.5 shrink-0 w-5 h-5 border flex items-center justify-center ${
                        isPositive
                          ? "border-primary/50 bg-primary/10"
                          : "border-destructive/50 bg-destructive/10"
                      }`}
                    >
                      {isPositive ? (
                        <Plus size={10} className="text-primary" />
                      ) : (
                        <Minus size={10} className="text-accent" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-[11px] text-foreground/80 leading-snug">
                        {entry.reason}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Clock size={9} className="text-muted-foreground" />
                        <span className="font-mono text-[9px] text-muted-foreground">
                          {formatDateShort(entry.timestamp)}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-sm font-bold shrink-0 ${
                        isPositive ? "text-primary" : "text-accent"
                      }`}
                    >
                      {isPositive ? `+${amount}` : amount}
                    </span>
                  </motion.div>
                );
              })}
          </div>
        )}
      </motion.div>

      {/* Flags received section */}
      {myFlags.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="elevated-card"
          data-ocid="flags-received-section"
        >
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
            <AlertTriangle size={13} className="text-chart-3" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              Zgłoszenia przeciwko Tobie
            </span>
            <Badge className="rounded-none bg-destructive/20 text-accent border border-destructive/40 font-mono text-[9px] ml-auto">
              {myFlags.length}
            </Badge>
          </div>
          <div className="divide-y divide-border" data-ocid="flags-list">
            {myFlags.map((flag, idx) => {
              const statusKey = flag.status as keyof typeof FLAG_STATUS_CONFIG;
              const statusCfg =
                FLAG_STATUS_CONFIG[statusKey] ?? FLAG_STATUS_CONFIG.pending;
              return (
                <div
                  key={flag.id.toString()}
                  className="px-4 py-2.5 space-y-1"
                  data-ocid={`flag-item.${idx + 1}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-mono text-[11px] text-foreground/80 leading-snug flex-1 min-w-0">
                      {flag.reason}
                    </p>
                    <Badge
                      className={`rounded-none font-mono text-[9px] border bg-transparent shrink-0 ${statusCfg.color} ${statusCfg.border}`}
                    >
                      {language === "pl"
                        ? statusCfg.label_pl
                        : statusCfg.label_en}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={9} className="text-muted-foreground" />
                    <span className="font-mono text-[9px] text-muted-foreground">
                      {formatDateShort(flag.timestamp)}
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground uppercase ml-2">
                      {flag.severity}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Threat Analysis — GOLD/VERIFIED only */}
      {canSeeThreats && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="elevated-card"
          data-ocid="threat-analysis-section"
        >
          <button
            type="button"
            className="w-full flex items-center gap-2 px-4 py-2.5 border-b border-border hover:bg-muted/10 transition-smooth text-left"
            onClick={() => setThreatSectionOpen((v) => !v)}
            data-ocid="threat-analysis-toggle"
          >
            <Activity size={13} className="text-destructive" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground flex-1">
              Analiza zagrożeń
            </span>
            <Badge className="rounded-none bg-destructive/10 text-accent border border-destructive/30 font-mono text-[9px]">
              {isEffectivelyVerified ? "VERIFIED" : "GOLD"}
            </Badge>
            {threatSectionOpen ? (
              <ChevronUp size={13} className="text-muted-foreground" />
            ) : (
              <ChevronDown size={13} className="text-muted-foreground" />
            )}
          </button>

          <AnimatePresence>
            {threatSectionOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-3">
                  {/* Run analysis button */}
                  <div className="flex items-center gap-3">
                    <Button
                      className="rounded-none bg-destructive/10 hover:bg-destructive/20 text-accent border border-destructive/40 font-mono text-xs uppercase tracking-widest flex items-center gap-2"
                      onClick={handleRunAnalysis}
                      disabled={analyzePatterns.isPending}
                      data-ocid="run-anomaly-analysis-button"
                    >
                      {analyzePatterns.isPending ? (
                        <>
                          <div className="w-3 h-3 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
                          Analizowanie...
                        </>
                      ) : (
                        <>
                          <Zap size={12} />
                          Uruchom analizę anomalii
                        </>
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-foreground h-8 w-8 rounded-none"
                      onClick={() => {
                        void refetchAnomalyReports();
                      }}
                      aria-label="Odśwież"
                      data-ocid="anomaly-refresh-button"
                    >
                      <RefreshCw size={12} />
                    </Button>
                    <span className="font-mono text-[9px] text-muted-foreground">
                      Auto-odświeżanie co 30s
                    </span>
                  </div>

                  {/* Anomaly reports list */}
                  {analyzePatterns.isPending ? (
                    <div
                      className="flex flex-col items-center py-8 gap-3"
                      data-ocid="anomaly-analysis-loading-state"
                    >
                      <div className="relative w-10 h-10">
                        <div className="absolute inset-0 rounded-full border-2 border-destructive/20 animate-ping" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Activity
                            size={18}
                            className="text-destructive animate-pulse"
                          />
                        </div>
                      </div>
                      <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                        Skanowanie wzorców aktywności...
                      </p>
                    </div>
                  ) : anomalyReports.length === 0 ? (
                    <div
                      className="flex flex-col items-center py-8 gap-2"
                      data-ocid="anomaly-reports-empty-state"
                    >
                      <Shield size={24} className="text-primary/40" />
                      <p className="font-mono text-[10px] text-primary uppercase tracking-widest">
                        Brak wykrytych anomalii
                      </p>
                      <p className="font-mono text-[9px] text-muted-foreground">
                        Uruchom analizę aby przeskanować aktywność sieci
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2" data-ocid="anomaly-reports-list">
                      <p className="font-mono text-[10px] text-muted-foreground">
                        {anomalyReports.length}{" "}
                        {anomalyReports.length === 1 ? "raport" : "raporty/ów"}{" "}
                        anomalii
                      </p>
                      {anomalyReports.map((report, idx) => (
                        <AnomalyReportItem
                          key={report.id.toString()}
                          report={report}
                          isVerified={canManageVerified}
                          idx={idx}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* VERIFIED Applications — VERIFIED users only */}
      {canManageVerified && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="elevated-card"
          data-ocid="verified-applications-section"
        >
          <button
            type="button"
            className="w-full flex items-center gap-2 px-4 py-2.5 border-b border-border hover:bg-muted/10 transition-smooth text-left"
            onClick={() => setVerifiedAppSectionOpen((v) => !v)}
            data-ocid="verified-applications-toggle"
          >
            <ShieldCheck size={13} className="text-cyan-400" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground flex-1">
              Wnioski VERIFIED
            </span>
            <Badge className="rounded-none bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 font-mono text-[9px]">
              {pendingVerifiedApps.length} oczekujących
            </Badge>
            {verifiedAppSectionOpen ? (
              <ChevronUp size={13} className="text-muted-foreground" />
            ) : (
              <ChevronDown size={13} className="text-muted-foreground" />
            )}
          </button>

          <AnimatePresence>
            {verifiedAppSectionOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-2">
                  {pendingVerifiedApps.length === 0 ? (
                    <div
                      className="flex flex-col items-center py-8 gap-2"
                      data-ocid="verified-apps-empty-state"
                    >
                      <ShieldCheck
                        size={24}
                        className="text-muted-foreground/30"
                      />
                      <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                        Brak oczekujących wniosków VERIFIED
                      </p>
                    </div>
                  ) : (
                    <div data-ocid="verified-apps-list">
                      {pendingVerifiedApps.map(
                        (app: VerifiedApplicationPublic, idx: number) => (
                          <VerifiedApplicationItem
                            key={app.id.toString()}
                            app={app}
                            idx={idx}
                          />
                        ),
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Principal info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="elevated-card p-4"
        data-ocid="principal-info"
      >
        <div className="flex items-start gap-3">
          <Shield size={14} className="text-muted-foreground mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
              {t("principal_id")}
            </p>
            <p className="font-mono text-[10px] text-foreground break-all">
              {principalText}
            </p>
          </div>
        </div>
      </motion.div>

      {/* ICP verification */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="elevated-card p-4"
        data-ocid="verification-info"
      >
        <div className="flex items-center gap-3">
          <CheckCircle size={14} className="text-primary shrink-0" />
          <div>
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
              Status weryfikacji na ICP
            </p>
            <p className="font-mono text-[11px] text-foreground">
              Tożsamość potwierdzona przez Internet Identity.{" "}
              <span className="text-muted-foreground">
                Historia reputacji jest niezmienna i przechowywana w łańcuchu.
              </span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Flag dialog */}
      <FlagDialog
        open={flagDialogOpen}
        onClose={() => setFlagDialogOpen(false)}
        targetPrincipal={principalText}
      />

      {/* Endorse dialog */}
      <EndorseDialog
        open={endorseDialogOpen}
        onClose={() => setEndorseDialogOpen(false)}
        targetPrincipal={principalText}
        targetUsername={username}
        targetTier={isEffectivelyVerified ? "verified" : tier}
        targetScore={reputationScore}
      />
    </div>
  );
}
