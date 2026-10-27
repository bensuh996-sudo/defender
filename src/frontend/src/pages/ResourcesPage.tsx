// Defender Platform — Version 12: Resources with Notification Bell — Build 2026-04-22
import type { ResourcePublic, ResourceResponsePublic } from "@/backend.d";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import {
  OfferType,
  ResourceStatus,
  ResourceType,
  ResponseType,
  useCreateResource,
  useListResourceResponses,
  useListResources,
  useMarkNotificationRead,
  useMyResourceNotifications,
  useRespondToResource,
  useUnreadNotificationCount,
  useUpdateResourceStatus,
} from "@/hooks/useQueries";
import { useTranslation } from "@/hooks/useTranslation";
import {
  Bell,
  CheckCircle,
  Droplets,
  Home,
  MessageCircle,
  MessageSquare,
  Package,
  Plus,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

/* ─── helpers ─── */

const TYPE_ICONS: Record<ResourceType, React.ElementType> = {
  [ResourceType.food]: Package,
  [ResourceType.water]: Droplets,
  [ResourceType.shelter]: Home,
};

const TYPE_COLORS: Record<ResourceType, string> = {
  [ResourceType.food]: "text-chart-3 border-chart-3",
  [ResourceType.water]: "text-primary border-primary",
  [ResourceType.shelter]: "text-accent border-accent",
};

const TYPE_BG: Record<ResourceType, string> = {
  [ResourceType.food]: "bg-chart-3/10",
  [ResourceType.water]: "bg-primary/10",
  [ResourceType.shelter]: "bg-accent/10",
};

const STATUS_CONFIG: Record<
  ResourceStatus,
  { label_pl: string; label_en: string; className: string }
> = {
  [ResourceStatus.open]: {
    label_pl: "OTWARTE",
    label_en: "OPEN",
    className: "bg-primary/10 text-primary border-primary/40",
  },
  [ResourceStatus.inProgress]: {
    label_pl: "W TOKU",
    label_en: "IN PROGRESS",
    className: "bg-chart-3/10 text-chart-3 border-chart-3/40",
  },
  [ResourceStatus.fulfilled]: {
    label_pl: "ZREALIZOWANE",
    label_en: "FULFILLED",
    className: "bg-muted text-muted-foreground border-border",
  },
};

const RESPONSE_TYPE_LABELS: Record<ResponseType, string> = {
  [ResponseType.interested]: "Zainteresowany 👋",
  [ResponseType.canHelp]: "Mogę pomóc ✅",
  [ResponseType.offering]: "Oferuję 📦",
  [ResponseType.requesting]: "Potrzebuję 🆘",
};

const RESPONSE_TYPE_SHORT: Record<ResponseType, string> = {
  [ResponseType.interested]: "Zainteresowany",
  [ResponseType.canHelp]: "Mogę pomóc",
  [ResponseType.offering]: "Oferuję",
  [ResponseType.requesting]: "Potrzebuję",
};

const RESPONSE_TYPE_COLORS: Record<ResponseType, string> = {
  [ResponseType.interested]: "text-primary border-primary/40 bg-primary/10",
  [ResponseType.canHelp]: "text-chart-2 border-chart-2/40 bg-chart-2/10",
  [ResponseType.offering]: "text-chart-3 border-chart-3/40 bg-chart-3/10",
  [ResponseType.requesting]: "text-accent border-accent/40 bg-accent/10",
};

function reputationTierLabel(score: bigint): {
  label: string;
  className: string;
} {
  const n = Number(score);
  if (n >= 500) return { label: "GOLD", className: "text-yellow-500" };
  if (n >= 100) return { label: "SILVER", className: "text-muted-foreground" };
  return { label: "BRONZE", className: "text-chart-3" };
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatTimestampFull(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function shortenPrincipal(p: { toText: () => string } | string): string {
  const text = typeof p === "string" ? p : p.toText();
  if (text.length <= 12) return text;
  return `${text.slice(0, 6)}…${text.slice(-4)}`;
}

/* ─── React Dialog component ─── */

interface ReactDialogProps {
  resource: ResourcePublic;
  open: boolean;
  onClose: () => void;
}

function ReactDialog({ resource, open, onClose }: ReactDialogProps) {
  const [responseType, setResponseType] = useState<ResponseType>(
    ResponseType.interested,
  );
  const [message, setMessage] = useState("");
  const [reacted, setReacted] = useState(false);
  const respondMutation = useRespondToResource();

  const goToPrivateMsg = (principalText: string) => {
    window.location.href = `/messaging?tab=prywatne&thread=${encodeURIComponent(principalText)}`;
  };

  const handleSubmit = () => {
    respondMutation.mutate(
      { resourceId: resource.id, responseType, message },
      {
        onSuccess: () => {
          toast.success("Reakcja wysłana! Zgłaszający zostanie powiadomiony.", {
            style: {
              background: "var(--card)",
              border: "1px solid oklch(0.65 0.2 145)",
              color: "oklch(0.65 0.2 145)",
            },
          });
          setReacted(true);
        },
        onError: () => toast.error("Błąd wysyłania reakcji"),
      },
    );
  };

  const handleClose = () => {
    setReacted(false);
    setMessage("");
    setResponseType(ResponseType.interested);
    onClose();
  };

  const handleSendMessage = () => {
    handleClose();
    goToPrivateMsg(resource.posterPrincipal.toText());
  };

  const isOffer = resource.offerType === OfferType.offer;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="bg-card border-border rounded-none max-w-md">
        <DialogHeader>
          <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground">
            Odpowiedz na {isOffer ? "ofertę" : "zapotrzebowanie"} #
            {resource.id.toString()}
          </DialogTitle>
        </DialogHeader>
        {reacted ? (
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-3 py-4">
              <div className="w-10 h-10 flex items-center justify-center border border-chart-2/50 bg-chart-2/10 text-chart-2">
                <MessageSquare size={18} />
              </div>
              <p className="font-mono text-xs text-foreground text-center">
                Reakcja wysłana! Możesz teraz napisać prywatną wiadomość
                bezpośrednio do autora zgłoszenia.
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                className="flex-1 rounded-none border border-border font-mono text-xs uppercase"
                onClick={handleClose}
                data-ocid="react-close-button"
              >
                Zamknij
              </Button>
              <Button
                className="flex-1 rounded-none bg-accent/10 border border-accent text-accent font-mono text-xs uppercase tracking-wider hover:bg-accent hover:text-card transition-smooth flex items-center gap-1.5"
                onClick={handleSendMessage}
                data-ocid="react-send-dm-button"
              >
                <MessageCircle size={13} />
                Wyślij wiadomość
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Typ reakcji
              </Label>
              <RadioGroup
                value={responseType}
                onValueChange={(v) => setResponseType(v as ResponseType)}
                className="grid grid-cols-2 gap-2"
                data-ocid="react-type-radio"
              >
                {(Object.values(ResponseType) as ResponseType[]).map((rt) => (
                  <div key={rt} className="flex items-center gap-2">
                    <RadioGroupItem
                      value={rt}
                      id={`rt-${rt}`}
                      className="border-primary text-primary"
                    />
                    <Label
                      htmlFor={`rt-${rt}`}
                      className="font-mono text-xs cursor-pointer text-foreground"
                    >
                      {RESPONSE_TYPE_LABELS[rt]}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Wiadomość (opcjonalna)
              </Label>
              <Textarea
                className="rounded-none border-input font-mono text-xs resize-none bg-background"
                rows={3}
                placeholder="Napisz wiadomość do zgłaszającego..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                data-ocid="react-message-textarea"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <Button
                variant="ghost"
                className="flex-1 rounded-none border border-border font-mono text-xs uppercase"
                onClick={handleClose}
                data-ocid="react-cancel-button"
              >
                Anuluj
              </Button>
              <Button
                className="flex-1 rounded-none bg-chart-2/10 border border-chart-2 text-chart-2 font-mono text-xs uppercase tracking-wider hover:bg-chart-2 hover:text-card transition-smooth"
                onClick={handleSubmit}
                disabled={respondMutation.isPending}
                data-ocid="react-submit-button"
              >
                {respondMutation.isPending ? "Wysyłanie…" : "Wyślij reakcję"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ─── Responses section inside detail modal ─── */

interface ResponsesSectionProps {
  resourceId: bigint;
  myPrincipal: string | null;
  isOwner: boolean;
  posterPrincipal?: string;
}

function ResponsesSection({
  resourceId,
  myPrincipal,
  isOwner,
  posterPrincipal,
}: ResponsesSectionProps) {
  const { data: responses, isLoading } = useListResourceResponses(resourceId);

  const goToPrivateMsg = (principalText: string) => {
    window.location.href = `/messaging?tab=prywatne&thread=${encodeURIComponent(principalText)}`;
  };

  if (isLoading) {
    return (
      <div className="space-y-2 pt-2 border-t border-border">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Reakcje
        </p>
        <Skeleton className="h-8 rounded-none bg-muted/30" />
        <Skeleton className="h-8 rounded-none bg-muted/30" />
      </div>
    );
  }

  if (!responses || responses.length === 0) {
    return (
      <div
        className="pt-2 border-t border-border"
        data-ocid="responses-empty-state"
      >
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
          Reakcje
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          Brak reakcji — bądź pierwszy!
        </p>
      </div>
    );
  }

  return (
    <div className="pt-2 border-t border-border space-y-2">
      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        Reakcje ({responses.length})
      </p>
      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        {responses.map((resp) => {
          const isMyResp =
            myPrincipal !== null && resp.responderId.toText() === myPrincipal;
          return (
            <div
              key={resp.id.toString()}
              className="flex items-start justify-between gap-2 p-2 bg-muted/20 border border-border"
              data-ocid={`response-item-${resp.id.toString()}`}
            >
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Badge
                    className={`rounded-none font-mono text-[9px] border ${RESPONSE_TYPE_COLORS[resp.responseType]}`}
                  >
                    {RESPONSE_TYPE_SHORT[resp.responseType]}
                  </Badge>
                  <span className="font-mono text-[9px] text-muted-foreground">
                    {isMyResp ? "Ty" : shortenPrincipal(resp.responderId)}
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground ml-auto">
                    {formatTimestampFull(resp.timestamp)}
                  </span>
                </div>
                {resp.message && (
                  <p className="font-body text-xs text-foreground leading-snug break-words">
                    {resp.message}
                  </p>
                )}
              </div>
              {isOwner && !isMyResp && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-none border border-primary/30 text-primary font-mono text-[9px] uppercase px-1.5 py-0.5 h-auto shrink-0 hover:bg-primary/10 flex items-center gap-1"
                  onClick={() => goToPrivateMsg(resp.responderId.toText())}
                  data-ocid={`contact-responder-${resp.id.toString()}`}
                >
                  <MessageCircle size={9} />
                  Napisz
                </Button>
              )}
              {!isOwner && isMyResp && posterPrincipal && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-none border border-accent/30 text-accent font-mono text-[9px] uppercase px-1.5 py-0.5 h-auto shrink-0 hover:bg-accent/10 flex items-center gap-1"
                  onClick={() => goToPrivateMsg(posterPrincipal)}
                  data-ocid={`message-poster-${resp.id.toString()}`}
                >
                  <MessageCircle size={9} />
                  Wiadomość
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Resource Card ─── */

interface ResourceCardProps {
  resource: ResourcePublic;
  myPrincipal: string | null;
  onMarkFulfilled: (id: bigint) => void;
  language: string;
  responsesCount?: number;
}

function ResourceCard({
  resource,
  myPrincipal,
  onMarkFulfilled,
  language,
  responsesCount,
}: ResourceCardProps) {
  const { t } = useTranslation();
  const [detailOpen, setDetailOpen] = useState(false);
  const [reactOpen, setReactOpen] = useState(false);
  const Icon = TYPE_ICONS[resource.resourceType];
  const typeColor = TYPE_COLORS[resource.resourceType];
  const typeBg = TYPE_BG[resource.resourceType];
  const statusCfg = STATUS_CONFIG[resource.status];
  const rep = reputationTierLabel(resource.posterReputation);
  const isOwner =
    myPrincipal !== null && resource.posterPrincipal.toText() === myPrincipal;

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="elevated-card p-4 space-y-3 cursor-pointer hover:bg-muted/10 transition-smooth"
        onClick={() => setDetailOpen(true)}
        data-ocid={`resource-card-${resource.id}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 border ${typeColor} ${typeBg}`}>
              <Icon size={14} className={typeColor.split(" ")[0]} />
            </div>
            <div>
              <Badge
                className={`rounded-none font-mono text-[10px] border ${typeColor} bg-transparent`}
              >
                {resource.resourceType.toUpperCase()}
              </Badge>
            </div>
          </div>
          <Badge
            className={`rounded-none font-mono text-[10px] border ${statusCfg.className}`}
          >
            {language === "pl" ? statusCfg.label_pl : statusCfg.label_en}
          </Badge>
        </div>

        <div>
          <p className="font-mono text-sm font-bold text-foreground">
            {resource.quantity}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
            {resource.location}
          </p>
          {resource.description && (
            <p className="font-body text-xs text-muted-foreground mt-1 line-clamp-2">
              {resource.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div className="flex items-center gap-1">
            <Star size={10} className={rep.className} />
            <span
              className={`font-mono text-[10px] font-bold ${rep.className}`}
            >
              {rep.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {typeof responsesCount === "number" && responsesCount > 0 && (
              <span className="font-mono text-[10px] text-muted-foreground flex items-center gap-0.5">
                <MessageSquare size={9} />
                {responsesCount}
              </span>
            )}
            <span className="font-mono text-[10px] text-muted-foreground">
              {formatTimestamp(resource.timestamp)}
            </span>
          </div>
        </div>

        {/* React button — not for owner */}
        {!isOwner && resource.status !== ResourceStatus.fulfilled && (
          <div className="pt-1">
            <Button
              size="sm"
              className="w-full rounded-none bg-chart-2/10 border border-chart-2/50 text-chart-2 font-mono text-[10px] uppercase tracking-wider hover:bg-chart-2 hover:text-card transition-smooth"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                setReactOpen(true);
              }}
              data-ocid={`react-btn-${resource.id}`}
            >
              ⚡ Zareaguj
            </Button>
          </div>
        )}
      </motion.div>

      {/* Detail Modal */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="bg-card border-border rounded-none max-w-md">
          <DialogHeader>
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2">
              <Icon size={14} className={typeColor.split(" ")[0]} />
              {resource.resourceType.toUpperCase()} — {resource.quantity}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {t("location")}
                </p>
                <p className="font-mono text-xs text-foreground">
                  {resource.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  Status
                </p>
                <Badge
                  className={`rounded-none font-mono text-[10px] border ${statusCfg.className}`}
                >
                  {language === "pl" ? statusCfg.label_pl : statusCfg.label_en}
                </Badge>
              </div>
            </div>
            {resource.description && (
              <div>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                  {t("description")}
                </p>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  {resource.description}
                </p>
              </div>
            )}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div className="flex items-center gap-1">
                <Star size={10} className={rep.className} />
                <span className={`font-mono text-[10px] ${rep.className}`}>
                  {rep.label} — {resource.posterReputation.toString()} pts
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                {formatTimestamp(resource.timestamp)}
              </span>
            </div>

            {/* Responses list */}
            <ResponsesSection
              resourceId={resource.id}
              myPrincipal={myPrincipal}
              isOwner={isOwner}
              posterPrincipal={resource.posterPrincipal.toText()}
            />

            {/* Owner: mark fulfilled */}
            {isOwner && resource.status !== ResourceStatus.fulfilled && (
              <Button
                className="w-full rounded-none bg-primary/10 border border-primary text-primary font-mono text-xs uppercase tracking-wider hover:bg-primary hover:text-primary-foreground"
                variant="ghost"
                onClick={() => {
                  onMarkFulfilled(resource.id);
                  setDetailOpen(false);
                }}
                data-ocid="mark-fulfilled-btn"
              >
                <CheckCircle size={14} className="mr-2" />
                {t("mark_fulfilled")}
              </Button>
            )}

            {/* Non-owner: react button */}
            {!isOwner && resource.status !== ResourceStatus.fulfilled && (
              <Button
                className="w-full rounded-none bg-chart-2/10 border border-chart-2 text-chart-2 font-mono text-xs uppercase tracking-wider hover:bg-chart-2 hover:text-card transition-smooth"
                variant="ghost"
                onClick={() => {
                  setDetailOpen(false);
                  setReactOpen(true);
                }}
                data-ocid="detail-react-btn"
              >
                ⚡ Zareaguj na{" "}
                {resource.offerType === OfferType.offer
                  ? "ofertę"
                  : "zapotrzebowanie"}
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* React dialog */}
      <ReactDialog
        resource={resource}
        open={reactOpen}
        onClose={() => setReactOpen(false)}
      />
    </>
  );
}

/* ─── Notification Bell ─── */

interface NotificationBellProps {
  myPrincipal: string | null;
  onOpenResource: (id: bigint) => void;
}

function NotificationBell({
  myPrincipal: _myPrincipal,
  onOpenResource,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { data: notifications } = useMyResourceNotifications();
  const { data: unreadCount } = useUnreadNotificationCount();
  const markRead = useMarkNotificationRead();

  const count = unreadCount ? Number(unreadCount) : 0;

  const handleNotificationClick = (notif: ResourceResponsePublic) => {
    if (!notif.isRead) {
      markRead.mutate(notif.id);
    }
    onOpenResource(notif.resourceId);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        className="relative p-1.5 border border-border hover:border-primary text-muted-foreground hover:text-primary transition-smooth"
        onClick={() => setOpen((o) => !o)}
        aria-label="Powiadomienia"
        data-ocid="notification-bell-button"
      >
        <Bell size={16} />
        {count > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 flex items-center justify-center bg-destructive text-destructive-foreground font-mono text-[9px] font-bold px-0.5 rounded-none">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Zamknij powiadomienia"
              className="fixed inset-0 z-40 cursor-default bg-transparent border-0"
              onClick={() => setOpen(false)}
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-1 w-80 bg-card border border-border shadow-lg z-50"
              data-ocid="notification-panel"
            >
              <div className="flex items-center justify-between px-3 py-2 border-b border-border">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Powiadomienia
                  {count > 0 && (
                    <span className="ml-2 text-destructive font-bold">
                      {count} nowych
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                  data-ocid="notification-close-button"
                >
                  <X size={12} />
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto">
                {!notifications || notifications.length === 0 ? (
                  <div
                    className="py-8 text-center"
                    data-ocid="notifications-empty-state"
                  >
                    <Bell
                      size={20}
                      className="text-muted-foreground mx-auto mb-2"
                    />
                    <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      Brak powiadomień
                    </p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <button
                      key={notif.id.toString()}
                      type="button"
                      className={`w-full text-left px-3 py-2.5 border-b border-border last:border-b-0 hover:bg-muted/20 transition-smooth ${
                        !notif.isRead
                          ? "bg-primary/5 border-l-2 border-l-primary"
                          : ""
                      }`}
                      onClick={() => handleNotificationClick(notif)}
                      data-ocid={`notification-item-${notif.id.toString()}`}
                    >
                      <div className="flex items-start gap-2">
                        <div className="flex-1 min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Badge
                              className={[
                                "rounded-none font-mono text-[9px] border",
                                RESPONSE_TYPE_COLORS[notif.responseType],
                              ].join(" ")}
                            >
                              {RESPONSE_TYPE_SHORT[notif.responseType]}
                            </Badge>
                            <span className="font-mono text-[9px] text-muted-foreground">
                              Zasób #{notif.resourceId.toString()}
                            </span>
                          </div>
                          <p className="font-mono text-[9px] text-muted-foreground">
                            Od: {shortenPrincipal(notif.responderId)}
                          </p>
                          {notif.message && (
                            <p className="font-body text-xs text-foreground leading-snug line-clamp-2 break-words">
                              {notif.message}
                            </p>
                          )}
                          <p className="font-mono text-[9px] text-muted-foreground">
                            {formatTimestampFull(notif.timestamp)}
                          </p>
                        </div>
                        {!notif.isRead && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1" />
                        )}
                      </div>
                      <p className="font-mono text-[9px] text-primary mt-1">
                        → Otwórz rozmowę
                      </p>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Filters ─── */

const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6"];

const FILTER_TYPES = [
  { value: "all", label_pl: "Wszystkie", label_en: "All" },
  { value: ResourceType.food, label_pl: "Żywność", label_en: "Food" },
  { value: ResourceType.water, label_pl: "Woda", label_en: "Water" },
  { value: ResourceType.shelter, label_pl: "Schronienie", label_en: "Shelter" },
];

/* ─── Main page ─── */

export default function ResourcesPage() {
  const { t, language } = useTranslation();
  const { user } = useAuth();
  const [filterType, setFilterType] = useState<ResourceType | "all">("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [highlightResourceId, setHighlightResourceId] = useState<bigint | null>(
    null,
  );
  const [form, setForm] = useState({
    resourceType: ResourceType.food,
    quantity: "",
    location: "",
    description: "",
    offerType: OfferType.offer,
  });

  const { data: resources, isLoading } = useListResources(
    filterType === "all" ? null : filterType,
    null,
  );
  const createResource = useCreateResource();
  const updateStatus = useUpdateResourceStatus();

  const requests =
    resources?.filter((r) => r.offerType === OfferType.request) ?? [];
  const offers =
    resources?.filter((r) => r.offerType === OfferType.offer) ?? [];

  const handleMarkFulfilled = (resourceId: bigint) => {
    updateStatus.mutate(
      { resourceId, status: ResourceStatus.fulfilled },
      {
        onSuccess: () =>
          toast.success(
            language === "pl" ? "Status zaktualizowany" : "Status updated",
          ),
        onError: () =>
          toast.error(language === "pl" ? "Błąd aktualizacji" : "Update error"),
      },
    );
  };

  const handleCreate = () => {
    if (!form.quantity || !form.location) {
      toast.error(
        language === "pl" ? "Wypełnij wymagane pola" : "Fill required fields",
      );
      return;
    }
    createResource.mutate(form, {
      onSuccess: () => {
        toast.success(
          language === "pl"
            ? "Zasób dodany pomyślnie"
            : "Resource added successfully",
        );
        setCreateOpen(false);
        setForm({
          resourceType: ResourceType.food,
          quantity: "",
          location: "",
          description: "",
          offerType: OfferType.offer,
        });
      },
      onError: () =>
        toast.error(language === "pl" ? "Błąd tworzenia" : "Creation error"),
    });
  };

  // When clicking "Open conversation" from notification bell
  const handleOpenFromNotification = (resourceId: bigint) => {
    setHighlightResourceId(resourceId);
    // Clear after a moment — the card's own onClick will open the detail
    setTimeout(() => setHighlightResourceId(null), 3000);
    toast.info(
      `Zasób #${resourceId.toString()} — kliknij kartę, aby otworzyć szczegóły.`,
    );
  };

  function renderGrid(list: ResourcePublic[]) {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
          {SKELETON_IDS.map((id) => (
            <Skeleton key={id} className="h-40 rounded-none bg-muted/30" />
          ))}
        </div>
      );
    }
    if (list.length === 0) {
      return (
        <div
          className="flex flex-col items-center justify-center py-16 space-y-3"
          data-ocid="empty-state"
        >
          <Package size={32} className="text-muted-foreground" />
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            {t("no_resources")}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground">
            {t("create_first_resource")}
          </p>
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
        {list.map((r) => (
          <div
            key={r.id.toString()}
            className={
              highlightResourceId === r.id
                ? "ring-1 ring-primary shadow-[0_0_8px_var(--primary)]"
                : ""
            }
          >
            <ResourceCard
              resource={r}
              myPrincipal={user?.principal ?? null}
              onMarkFulfilled={handleMarkFulfilled}
              language={language}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="p-4 space-y-4 overflow-auto h-full"
      data-ocid="resources-page"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Package size={16} className="text-accent" />
          <h1 className="font-display font-bold text-lg tracking-wider uppercase text-foreground">
            {t("resource_status")}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <NotificationBell
            myPrincipal={user?.principal ?? null}
            onOpenResource={handleOpenFromNotification}
          />
          <Button
            size="sm"
            className="rounded-none bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider"
            onClick={() => setCreateOpen(true)}
            data-ocid="add-resource-btn"
          >
            <Plus size={14} className="mr-1" />
            {t("create_resource")}
          </Button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-1 flex-wrap">
        {FILTER_TYPES.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilterType(f.value as ResourceType | "all")}
            className={`font-mono text-[10px] uppercase px-2 py-0.5 border transition-smooth ${
              filterType === f.value
                ? "bg-primary/10 border-primary text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
            data-ocid={`filter-type-${f.value}`}
          >
            {language === "pl" ? f.label_pl : f.label_en}
          </button>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="requests" className="w-full">
        <TabsList className="rounded-none bg-card border border-border h-auto p-0">
          <TabsTrigger
            value="requests"
            className="rounded-none font-mono text-xs uppercase tracking-wider data-[state=active]:bg-accent/10 data-[state=active]:text-accent"
            data-ocid="tab-requests"
          >
            {t("tab_requests")}{" "}
            <span className="ml-1.5 font-bold">
              ({isLoading ? "…" : requests.length})
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="offers"
            className="rounded-none font-mono text-xs uppercase tracking-wider data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            data-ocid="tab-offers"
          >
            {t("tab_offers")}{" "}
            <span className="ml-1.5 font-bold">
              ({isLoading ? "…" : offers.length})
            </span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="requests" className="mt-0">
          {renderGrid(requests)}
        </TabsContent>
        <TabsContent value="offers" className="mt-0">
          {renderGrid(offers)}
        </TabsContent>
      </Tabs>

      {/* Create Resource Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="bg-card border-border rounded-none max-w-md">
          <DialogHeader>
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground">
              {t("create_resource")}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("type")}
              </Label>
              <Select
                value={form.resourceType}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, resourceType: v as ResourceType }))
                }
              >
                <SelectTrigger
                  className="rounded-none border-input font-mono text-xs"
                  data-ocid="resource-type-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none bg-popover border-border">
                  <SelectItem
                    value={ResourceType.food}
                    className="font-mono text-xs"
                  >
                    {t("res_type_food")}
                  </SelectItem>
                  <SelectItem
                    value={ResourceType.water}
                    className="font-mono text-xs"
                  >
                    {t("res_type_water")}
                  </SelectItem>
                  <SelectItem
                    value={ResourceType.shelter}
                    className="font-mono text-xs"
                  >
                    {t("res_type_shelter")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("quantity")} *
              </Label>
              <Input
                className="rounded-none border-input font-mono text-xs"
                placeholder={
                  language === "pl"
                    ? "np. 50 kg, 10 litrów"
                    : "e.g. 50 kg, 10 litres"
                }
                value={form.quantity}
                onChange={(e) =>
                  setForm((f) => ({ ...f, quantity: e.target.value }))
                }
                data-ocid="quantity-input"
              />
            </div>

            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("location")} *
              </Label>
              <Input
                className="rounded-none border-input font-mono text-xs"
                placeholder={t("current_location")}
                value={form.location}
                onChange={(e) =>
                  setForm((f) => ({ ...f, location: e.target.value }))
                }
                data-ocid="location-input"
              />
            </div>

            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("description")}
              </Label>
              <Textarea
                className="rounded-none border-input font-mono text-xs resize-none"
                rows={3}
                placeholder={
                  language === "pl"
                    ? "Dodatkowe informacje..."
                    : "Additional details..."
                }
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                data-ocid="description-textarea"
              />
            </div>

            <div className="space-y-2">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("offer_type_label")}
              </Label>
              <RadioGroup
                value={form.offerType}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, offerType: v as OfferType }))
                }
                className="flex gap-4"
                data-ocid="offer-type-radio"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    value={OfferType.offer}
                    id="offer"
                    className="border-primary text-primary"
                  />
                  <Label
                    htmlFor="offer"
                    className="font-mono text-xs text-primary cursor-pointer"
                  >
                    {t("offer_resource")}
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    value={OfferType.request}
                    id="request"
                    className="border-accent text-accent"
                  />
                  <Label
                    htmlFor="request"
                    className="font-mono text-xs text-accent cursor-pointer"
                  >
                    {t("request_resource")}
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="ghost"
                className="flex-1 rounded-none border border-border font-mono text-xs uppercase"
                onClick={() => setCreateOpen(false)}
              >
                {t("cancel")}
              </Button>
              <Button
                className="flex-1 rounded-none bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider"
                onClick={handleCreate}
                disabled={createResource.isPending}
                data-ocid="create-resource-submit"
              >
                {createResource.isPending ? t("loading") : t("submit")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
