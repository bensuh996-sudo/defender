import { c as createLucideIcon, u as useTranslation, e as useUser, j as jsxRuntimeExports, S as Shield, m as motion, B as Badge, P as Package, F as FileText } from "./index-B7BsGDo3.js";
import { x as useMyProfile, k as useListResources, t as useListInfoPosts, y as ReputationTier } from "./useQueries-pSPXpU9U.js";
import { S as Skeleton } from "./skeleton-D6_mzxkD.js";
import { S as Star } from "./star-DcQp-UGu.js";
import { C as Clock } from "./clock-CTM8kuej.js";
import { C as CircleCheckBig } from "./circle-check-big-B0lv4Wqg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode);
const TIER_CONFIG = {
  [ReputationTier.bronze]: {
    label_pl: "Brązowy",
    label_en: "Bronze",
    color: "text-chart-3",
    borderColor: "border-chart-3",
    barColor: "bg-chart-3",
    min: 0,
    max: 100
  },
  [ReputationTier.silver]: {
    label_pl: "Srebrny",
    label_en: "Silver",
    color: "text-muted-foreground",
    borderColor: "border-muted-foreground",
    barColor: "bg-muted-foreground",
    min: 100,
    max: 500
  },
  [ReputationTier.gold]: {
    label_pl: "Złoty",
    label_en: "Gold",
    color: "text-yellow-400",
    borderColor: "border-yellow-400",
    barColor: "bg-yellow-400",
    min: 500,
    max: 1e3
  }
};
function formatDate(ts, locale) {
  const ms = Number(ts / 1000000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(locale === "pl" ? "pl-PL" : "en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}
function truncatePrincipal(p) {
  if (p.length <= 20) return p;
  return `${p.slice(0, 12)}...${p.slice(-6)}`;
}
function ProfilePage() {
  const { t, language } = useTranslation();
  const { user: localUser } = useUser();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: resources } = useListResources();
  const { data: infoPosts } = useListInfoPosts();
  const myPrincipalText = profile == null ? void 0 : profile.principal.toText();
  const myResourceCount = (resources == null ? void 0 : resources.filter((r) => r.posterPrincipal.toText() === myPrincipalText).length) ?? 0;
  const myInfoPostCount = (infoPosts == null ? void 0 : infoPosts.filter((p) => p.authorPrincipal.toText() === myPrincipalText).length) ?? 0;
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-ocid": "profile-page-loading", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-48 rounded-none bg-muted/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-none bg-muted/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: ["s1", "s2", "s3"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-none bg-muted/30" }, id)) })
    ] });
  }
  const reputationScore = profile ? Number(profile.reputationScore) : (localUser == null ? void 0 : localUser.reputationScore) ?? 0;
  const username = (profile == null ? void 0 : profile.username) ?? (localUser == null ? void 0 : localUser.username) ?? "—";
  const principalText = profile ? profile.principal.toText() : (localUser == null ? void 0 : localUser.principal) ?? "—";
  const createdAt = profile == null ? void 0 : profile.createdAt;
  const tier = (profile == null ? void 0 : profile.tier) ?? ReputationTier.bronze;
  const contributionCount = profile ? Number(profile.contributionCount) : myResourceCount + myInfoPostCount;
  const tierCfg = TIER_CONFIG[tier];
  const tierProgress = tier === ReputationTier.gold ? 100 : Math.min(
    (reputationScore - tierCfg.min) / (tierCfg.max - tierCfg.min) * 100,
    100
  );
  const nextTier = tier === ReputationTier.bronze ? ReputationTier.silver : tier === ReputationTier.silver ? ReputationTier.gold : null;
  const pointsToNextTier = nextTier ? Math.max(0, TIER_CONFIG[nextTier].min - reputationScore) : 0;
  const stats = [
    {
      id: "contributions",
      icon: Award,
      value: contributionCount,
      label_pl: "Kontrybucje",
      label_en: "Contributions",
      color: "text-accent"
    },
    {
      id: "resources",
      icon: Package,
      value: myResourceCount,
      label_pl: "Zasoby",
      label_en: "Resources",
      color: "text-chart-3"
    },
    {
      id: "posts",
      icon: FileText,
      value: myInfoPostCount,
      label_pl: "Posty",
      label_en: "Posts",
      color: "text-primary"
    },
    {
      id: "verified",
      icon: CircleCheckBig,
      value: reputationScore,
      label_pl: "Reputacja",
      label_en: "Reputation",
      color: "text-primary"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 space-y-4 overflow-auto h-full",
      "data-ocid": "profile-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border pb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg tracking-wider uppercase text-foreground", children: t("profile_title") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            className: "elevated-card p-5",
            "data-ocid": "profile-card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-16 h-16 border flex items-center justify-center ${tierCfg.borderColor} bg-card`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `font-display font-bold text-2xl ${tierCfg.color}`,
                          children: username.charAt(0).toUpperCase()
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `absolute -bottom-1 -right-1 w-3 h-3 ${tierCfg.barColor} border border-background`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground tracking-wider", children: username }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground mt-0.5", children: truncatePrincipal(principalText) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: `rounded-none font-mono text-[10px] border bg-transparent shrink-0 ${tierCfg.color} ${tierCfg.borderColor}`,
                        children: language === "pl" ? tierCfg.label_pl : tierCfg.label_en
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("reputation_score") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14, className: "text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-lg font-bold text-foreground", children: reputationScore })
                      ] })
                    ] }),
                    createdAt !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-border pl-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("joined") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11, className: "text-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-foreground", children: formatDate(createdAt, language) })
                      ] })
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: [
                    t("tier_label"),
                    " —",
                    " ",
                    language === "pl" ? tierCfg.label_pl : tierCfg.label_en
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-mono text-[10px] font-bold ${tierCfg.color}`,
                      children: nextTier ? `${reputationScore} / ${TIER_CONFIG[nextTier].min} — ${pointsToNextTier} ${language === "pl" ? "do awansu" : "to next tier"}` : `${reputationScore} pts — MAX`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { width: 0 },
                    animate: { width: `${tierProgress}%` },
                    transition: { delay: 0.3, duration: 0.7 },
                    className: `h-full ${tierCfg.barColor}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-[9px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    tierCfg.min,
                    " pts"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    tierCfg.max,
                    "+ pts"
                  ] })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 + i * 0.07 },
            className: "elevated-card p-3 text-center space-y-1",
            "data-ocid": `stat-${stat.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { size: 16, className: `${stat.color} mx-auto` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-mono text-xl font-bold ${stat.color}`, children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] text-muted-foreground uppercase tracking-wider", children: language === "pl" ? stat.label_pl : stat.label_en })
            ]
          },
          stat.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.4 },
            className: "elevated-card p-4",
            "data-ocid": "principal-info",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14, className: "text-muted-foreground mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1", children: t("principal_id") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-foreground break-all", children: principalText })
              ] })
            ] })
          }
        )
      ]
    }
  );
}
export {
  ProfilePage as default
};
