import { ReputationTier } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/contexts/UserContext";
import {
  useListInfoPosts,
  useListResources,
  useMyProfile,
} from "@/hooks/useQueries";
import { useTranslation } from "@/hooks/useTranslation";
import {
  Award,
  CheckCircle,
  Clock,
  FileText,
  Package,
  Shield,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

const TIER_CONFIG: Record<
  ReputationTier,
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
    color: "text-chart-3",
    borderColor: "border-chart-3",
    barColor: "bg-chart-3",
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
    max: 1000,
  },
};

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

function truncatePrincipal(p: string): string {
  if (p.length <= 20) return p;
  return `${p.slice(0, 12)}...${p.slice(-6)}`;
}

export default function ProfilePage() {
  const { t, language } = useTranslation();
  const { user: localUser } = useUser();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: resources } = useListResources();
  const { data: infoPosts } = useListInfoPosts();

  // Count resources and info posts by this user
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

  // Use backend profile if available, fall back to local context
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

  const tierCfg = TIER_CONFIG[tier];
  const tierProgress =
    tier === ReputationTier.gold
      ? 100
      : Math.min(
          ((reputationScore - tierCfg.min) / (tierCfg.max - tierCfg.min)) * 100,
          100,
        );
  const nextTier: ReputationTier | null =
    tier === ReputationTier.bronze
      ? ReputationTier.silver
      : tier === ReputationTier.silver
        ? ReputationTier.gold
        : null;
  const pointsToNextTier = nextTier
    ? Math.max(0, TIER_CONFIG[nextTier].min - reputationScore)
    : 0;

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
      id: "verified",
      icon: CheckCircle,
      value: reputationScore,
      label_pl: "Reputacja",
      label_en: "Reputation",
      color: "text-primary",
    },
  ];

  return (
    <div
      className="p-4 space-y-4 overflow-auto h-full"
      data-ocid="profile-page"
    >
      {/* Header */}
      <div className="border-b border-border pb-3 flex items-center gap-2">
        <Shield size={16} className="text-accent" />
        <h1 className="font-display font-bold text-lg tracking-wider uppercase text-foreground">
          {t("profile_title")}
        </h1>
      </div>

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
              className={`w-16 h-16 border flex items-center justify-center ${tierCfg.borderColor} bg-card`}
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
                <h2 className="font-display font-bold text-xl text-foreground tracking-wider">
                  {username}
                </h2>
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
                  {truncatePrincipal(principalText)}
                </p>
              </div>
              <Badge
                className={`rounded-none font-mono text-[10px] border bg-transparent shrink-0 ${tierCfg.color} ${tierCfg.borderColor}`}
              >
                {language === "pl" ? tierCfg.label_pl : tierCfg.label_en}
              </Badge>
            </div>

            <div className="flex items-center gap-4 mt-3">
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

        {/* Reputation tier progress */}
        <div className="mt-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
              {t("tier_label")} —{" "}
              {language === "pl" ? tierCfg.label_pl : tierCfg.label_en}
            </span>
            <span
              className={`font-mono text-[10px] font-bold ${tierCfg.color}`}
            >
              {nextTier
                ? `${reputationScore} / ${TIER_CONFIG[nextTier].min} — ${pointsToNextTier} ${language === "pl" ? "do awansu" : "to next tier"}`
                : `${reputationScore} pts — MAX`}
            </span>
          </div>
          <div className="h-1.5 bg-muted border border-border overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${tierProgress}%` }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className={`h-full ${tierCfg.barColor}`}
            />
          </div>
          <div className="flex justify-between font-mono text-[9px] text-muted-foreground">
            <span>{tierCfg.min} pts</span>
            <span>{tierCfg.max}+ pts</span>
          </div>
        </div>
      </motion.div>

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

      {/* Info about principal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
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
    </div>
  );
}
