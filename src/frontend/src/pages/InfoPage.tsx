// Defender Platform — Version 17: Information Board — Build 2026-04-23
import { InfoPostStatus } from "@/backend";
import type { InfoPostPublic } from "@/backend.d";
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
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateInfoPost,
  useIsNewAccount,
  useListInfoPosts,
  useVoteInfoPost,
} from "@/hooks/useQueries";
import { useTranslation } from "@/hooks/useTranslation";
import {
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  FileText,
  Flag,
  Lock,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_CONFIG: Record<
  InfoPostStatus,
  {
    icon: React.ElementType;
    className: string;
    label_pl: string;
    label_en: string;
    pulse?: boolean;
  }
> = {
  [InfoPostStatus.verified]: {
    icon: CheckCircle,
    className: "bg-primary/20 text-primary border border-primary/40",
    label_pl: "ZWERYFIKOWANE",
    label_en: "VERIFIED",
  },
  [InfoPostStatus.pending]: {
    icon: AlertTriangle,
    className: "bg-chart-3/20 text-chart-3 border border-chart-3/50",
    label_pl: "OCZEKUJĄCE",
    label_en: "PENDING",
  },
  [InfoPostStatus.disputed]: {
    icon: Flag,
    className: "bg-destructive/20 text-accent border border-destructive/40",
    label_pl: "KWESTIONOWANE",
    label_en: "DISPUTED",
    pulse: true,
  },
};

function trustScoreColor(score: number): string {
  if (score >= 80) return "text-primary";
  if (score <= 20) return "text-accent";
  return "text-chart-3";
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const FILTER_OPTIONS = [
  { value: "all", label_pl: "Wszystkie", label_en: "All" },
  {
    value: InfoPostStatus.verified,
    label_pl: "Zweryfikowane",
    label_en: "Verified",
  },
  {
    value: InfoPostStatus.pending,
    label_pl: "Oczekujące",
    label_en: "Pending",
  },
  {
    value: InfoPostStatus.disputed,
    label_pl: "Kwestionowane",
    label_en: "Disputed",
  },
];

interface PostCardProps {
  post: InfoPostPublic;
  language: string;
  onVote: (postId: bigint, isUpvote: boolean) => void;
  isVoting: boolean;
  isNewAccount: boolean;
}

function PostCard({
  post,
  language,
  onVote,
  isVoting,
  isNewAccount,
}: PostCardProps) {
  const { t } = useTranslation();
  const [detailOpen, setDetailOpen] = useState(false);
  const cfg = STATUS_CONFIG[post.status];
  const StatusIcon = cfg.icon;
  const trustScore = Number(post.aiTrustScore);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="elevated-card p-4 space-y-3 cursor-pointer hover:bg-muted/10 transition-smooth"
        onClick={() => setDetailOpen(true)}
        data-ocid={`info-post-${post.id}`}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-mono text-sm font-bold text-foreground leading-snug min-w-0">
            {post.title}
          </h3>
          <Badge
            className={`shrink-0 rounded-none font-mono text-[10px] flex items-center gap-1 ${cfg.className} ${cfg.pulse ? "alert-pulse" : ""}`}
          >
            <StatusIcon size={10} />
            {language === "pl" ? cfg.label_pl : cfg.label_en}
          </Badge>
        </div>

        <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {post.content}
        </p>

        {/* AI Trust bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
              {t("ai_trust_score")}
            </span>
            <span
              className={`font-mono text-[10px] font-bold ${trustScoreColor(trustScore)}`}
            >
              {trustScore}%
            </span>
          </div>
          <Progress value={trustScore} className="h-1 rounded-none bg-muted" />
        </div>

        <div
          role="toolbar"
          className="flex items-center justify-between pt-1 border-t border-border"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-1">
            <span className="font-mono text-[10px] text-muted-foreground">
              {t("source")}:{" "}
              <span className="text-foreground">{post.source}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-muted-foreground">
              {formatTimestamp(post.timestamp)}
            </span>
            <div className="flex items-center gap-1">
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-0.5 font-mono text-[10px] text-primary hover:text-primary/80 transition-smooth disabled:opacity-50"
                  onClick={() => !isNewAccount && onVote(post.id, true)}
                  disabled={isVoting || isNewAccount}
                  aria-label={t("upvote")}
                  data-ocid={`upvote-${post.id}`}
                >
                  {isNewAccount ? <Lock size={10} /> : <ChevronUp size={14} />}
                  {post.upvotes.toString()}
                </button>
                {isNewAccount && (
                  <div className="absolute right-0 bottom-6 z-10 hidden group-hover:flex bg-card border border-border shadow-lg p-2 w-52">
                    <p className="font-mono text-[10px] text-muted-foreground leading-relaxed">
                      Konto musi mieć minimum 7 dni aby głosować
                    </p>
                  </div>
                )}
              </div>
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-0.5 font-mono text-[10px] text-accent hover:text-accent/80 transition-smooth disabled:opacity-50"
                  onClick={() => !isNewAccount && onVote(post.id, false)}
                  disabled={isVoting || isNewAccount}
                  aria-label={t("downvote")}
                  data-ocid={`downvote-${post.id}`}
                >
                  {isNewAccount ? (
                    <Lock size={10} />
                  ) : (
                    <ChevronDown size={14} />
                  )}
                  {post.downvotes.toString()}
                </button>
                {isNewAccount && (
                  <div className="absolute right-0 bottom-6 z-10 hidden group-hover:flex bg-card border border-border shadow-lg p-2 w-52">
                    <p className="font-mono text-[10px] text-muted-foreground leading-relaxed">
                      Konto musi mieć minimum 7 dni aby głosować
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="bg-card border-border rounded-none max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground pr-6">
              {post.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                className={`rounded-none font-mono text-[10px] flex items-center gap-1 ${cfg.className}`}
              >
                <StatusIcon size={10} />
                {language === "pl" ? cfg.label_pl : cfg.label_en}
              </Badge>
            </div>

            <div>
              <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                {t("full_content")}
              </p>
              <p className="font-body text-sm text-foreground leading-relaxed">
                {post.content}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {t("ai_trust_score")}
                </span>
                <span
                  className={`font-mono text-sm font-bold ${trustScoreColor(trustScore)}`}
                >
                  {trustScore}%
                </span>
              </div>
              <Progress
                value={trustScore}
                className="h-1.5 rounded-none bg-muted"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
              <div>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {t("source")}
                </p>
                <p className="font-mono text-xs text-foreground">
                  {post.source}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {t("timestamp")}
                </p>
                <p className="font-mono text-xs text-foreground">
                  {formatTimestamp(post.timestamp)}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-1 font-mono text-xs text-primary hover:text-primary/80 transition-smooth border border-primary/40 px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => !isNewAccount && onVote(post.id, true)}
                  disabled={isNewAccount}
                  aria-label={t("upvote")}
                  data-ocid={`modal-upvote-${post.id}`}
                >
                  {isNewAccount ? <Lock size={10} /> : <ChevronUp size={14} />}
                  {t("upvote")} ({post.upvotes.toString()})
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1 font-mono text-xs text-accent hover:text-accent/80 transition-smooth border border-accent/40 px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => !isNewAccount && onVote(post.id, false)}
                  disabled={isNewAccount}
                  aria-label={t("downvote")}
                  data-ocid={`modal-downvote-${post.id}`}
                >
                  {isNewAccount ? (
                    <Lock size={10} />
                  ) : (
                    <ChevronDown size={14} />
                  )}
                  {t("downvote")} ({post.downvotes.toString()})
                </button>
              </div>
              {isNewAccount && (
                <p className="font-mono text-xs text-muted-foreground">
                  Konto musi mieć minimum 7 dni aby głosować
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

const SKELETON_IDS = ["sk1", "sk2", "sk3", "sk4"];

export default function InfoPage() {
  const { t, language } = useTranslation();
  const [filterStatus, setFilterStatus] = useState<InfoPostStatus | "all">(
    "all",
  );
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", source: "" });

  const { data: posts, isLoading } = useListInfoPosts();
  const createPost = useCreateInfoPost();
  const votePost = useVoteInfoPost();
  const { data: isNewAccountRaw } = useIsNewAccount();
  const isNewAccount = isNewAccountRaw ?? false;

  const filtered =
    posts?.filter((p) => filterStatus === "all" || p.status === filterStatus) ??
    [];

  const handleVote = (postId: bigint, isUpvote: boolean) => {
    votePost.mutate(
      { postId, isUpvote },
      {
        onError: () =>
          toast.error(language === "pl" ? "Błąd głosowania" : "Vote error"),
      },
    );
  };

  const handleCreate = () => {
    if (!form.title || !form.content) {
      toast.error(
        language === "pl"
          ? "Tytuł i treść są wymagane"
          : "Title and content are required",
      );
      return;
    }
    createPost.mutate(form, {
      onSuccess: () => {
        toast.success(
          language === "pl"
            ? "Post dodany pomyślnie"
            : "Post added successfully",
        );
        setCreateOpen(false);
        setForm({ title: "", content: "", source: "" });
      },
      onError: () =>
        toast.error(language === "pl" ? "Błąd tworzenia" : "Creation error"),
    });
  };

  return (
    <div className="p-4 space-y-4 overflow-auto h-full" data-ocid="info-page">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-accent" />
          <h1 className="font-display font-bold text-lg tracking-wider uppercase text-foreground">
            {t("info_title")}
          </h1>
        </div>
        <Button
          size="sm"
          className="rounded-none bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider"
          onClick={() => setCreateOpen(true)}
          data-ocid="create-post-btn"
        >
          <Plus size={14} className="mr-1" />
          {t("create_post")}
        </Button>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-1 flex-wrap">
        {FILTER_OPTIONS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilterStatus(f.value as InfoPostStatus | "all")}
            className={`font-mono text-[10px] uppercase px-2 py-0.5 border transition-smooth ${
              filterStatus === f.value
                ? "bg-primary/10 border-primary text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
            data-ocid={`info-filter-${f.value}`}
          >
            {language === "pl" ? f.label_pl : f.label_en}
          </button>
        ))}
      </div>

      {/* Posts list */}
      {isLoading ? (
        <div className="space-y-3" data-ocid="info-list-loading">
          {SKELETON_IDS.map((id) => (
            <Skeleton key={id} className="h-40 rounded-none bg-muted/30" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 space-y-3"
          data-ocid="info-empty-state"
        >
          <FileText size={32} className="text-muted-foreground" />
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            {t("no_posts")}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground">
            {t("create_first_post")}
          </p>
        </div>
      ) : (
        <div className="space-y-3" data-ocid="info-list">
          {filtered.map((post) => (
            <PostCard
              key={post.id.toString()}
              post={post}
              language={language}
              onVote={handleVote}
              isVoting={votePost.isPending}
              isNewAccount={isNewAccount}
            />
          ))}
        </div>
      )}

      {/* Create Post Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="bg-card border-border rounded-none max-w-md">
          <DialogHeader>
            <DialogTitle className="font-mono text-sm uppercase tracking-widest text-foreground">
              {t("create_post")}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("post_title")} *
              </Label>
              <Input
                className="rounded-none border-input font-mono text-xs"
                placeholder={
                  language === "pl"
                    ? "Krótki, opisowy tytuł..."
                    : "Short, descriptive title..."
                }
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                data-ocid="post-title-input"
              />
            </div>

            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("post_content")} *
              </Label>
              <Textarea
                className="rounded-none border-input font-mono text-xs resize-none"
                rows={5}
                placeholder={
                  language === "pl"
                    ? "Szczegółowy opis sytuacji lub informacji..."
                    : "Detailed description of the situation or information..."
                }
                value={form.content}
                onChange={(e) =>
                  setForm((f) => ({ ...f, content: e.target.value }))
                }
                data-ocid="post-content-textarea"
              />
            </div>

            <div className="space-y-1">
              <Label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {t("post_source")}
              </Label>
              <Input
                className="rounded-none border-input font-mono text-xs"
                placeholder="UNHCR-UA-2026 / USER-ID / NGO-NAME"
                value={form.source}
                onChange={(e) =>
                  setForm((f) => ({ ...f, source: e.target.value }))
                }
                data-ocid="post-source-input"
              />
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
                disabled={createPost.isPending}
                data-ocid="create-post-submit"
              >
                {createPost.isPending ? t("loading") : t("submit")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
