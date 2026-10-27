import { r as reactExports, j as jsxRuntimeExports, e as cn, u as useTranslation, F as FileText, a as Button, T as TriangleAlert, m as motion, B as Badge, L as Lock } from "./index-CoX6Df7O.js";
import { e as useListInfoPosts, f as useCreateInfoPost, g as useVoteInfoPost, b as useIsNewAccount, I as InfoPostStatus, T as Textarea } from "./useQueries-DohLkCbc.js";
import { P as Primitive, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as Label } from "./label-C3LI1IzE.js";
import { I as Input } from "./input-CrUxCuAf.js";
import { P as Plus, S as Skeleton } from "./skeleton-DKDEm5x5.js";
import { u as ue, C as CircleCheckBig, a as ChevronUp } from "./index-DXtTWJg8.js";
import { F as Flag } from "./index-BOQHVFTm.js";
import { C as ChevronDown } from "./chevron-down-Ywy4THgF.js";
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a;
      const { scope, children, ...context } = props;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
var PROGRESS_NAME = "Progress";
var DEFAULT_MAX = 100;
var [createProgressContext] = createContextScope(PROGRESS_NAME);
var [ProgressProvider, useProgressContext] = createProgressContext(PROGRESS_NAME);
var Progress$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeProgress,
      value: valueProp = null,
      max: maxProp,
      getValueLabel = defaultGetValueLabel,
      ...progressProps
    } = props;
    if ((maxProp || maxProp === 0) && !isValidMaxNumber(maxProp)) {
      console.error(getInvalidMaxError(`${maxProp}`, "Progress"));
    }
    const max = isValidMaxNumber(maxProp) ? maxProp : DEFAULT_MAX;
    if (valueProp !== null && !isValidValueNumber(valueProp, max)) {
      console.error(getInvalidValueError(`${valueProp}`, "Progress"));
    }
    const value = isValidValueNumber(valueProp, max) ? valueProp : null;
    const valueLabel = isNumber(value) ? getValueLabel(value, max) : void 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressProvider, { scope: __scopeProgress, value, max, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "aria-valuemax": max,
        "aria-valuemin": 0,
        "aria-valuenow": isNumber(value) ? value : void 0,
        "aria-valuetext": valueLabel,
        role: "progressbar",
        "data-state": getProgressState(value, max),
        "data-value": value ?? void 0,
        "data-max": max,
        ...progressProps,
        ref: forwardedRef
      }
    ) });
  }
);
Progress$1.displayName = PROGRESS_NAME;
var INDICATOR_NAME = "ProgressIndicator";
var ProgressIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeProgress, ...indicatorProps } = props;
    const context = useProgressContext(INDICATOR_NAME, __scopeProgress);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "data-state": getProgressState(context.value, context.max),
        "data-value": context.value ?? void 0,
        "data-max": context.max,
        ...indicatorProps,
        ref: forwardedRef
      }
    );
  }
);
ProgressIndicator.displayName = INDICATOR_NAME;
function defaultGetValueLabel(value, max) {
  return `${Math.round(value / max * 100)}%`;
}
function getProgressState(value, maxValue) {
  return value == null ? "indeterminate" : value === maxValue ? "complete" : "loading";
}
function isNumber(value) {
  return typeof value === "number";
}
function isValidMaxNumber(max) {
  return isNumber(max) && !isNaN(max) && max > 0;
}
function isValidValueNumber(value, max) {
  return isNumber(value) && !isNaN(value) && value <= max && value >= 0;
}
function getInvalidMaxError(propValue, componentName) {
  return `Invalid prop \`max\` of value \`${propValue}\` supplied to \`${componentName}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${DEFAULT_MAX}\`.`;
}
function getInvalidValueError(propValue, componentName) {
  return `Invalid prop \`value\` of value \`${propValue}\` supplied to \`${componentName}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${DEFAULT_MAX} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var Root = Progress$1;
var Indicator = ProgressIndicator;
function Progress({
  className,
  value,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "progress",
      className: cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "progress-indicator",
          className: "bg-primary h-full w-full flex-1 transition-all",
          style: { transform: `translateX(-${100 - (value || 0)}%)` }
        }
      )
    }
  );
}
const STATUS_CONFIG = {
  [InfoPostStatus.verified]: {
    icon: CircleCheckBig,
    className: "bg-primary/20 text-primary border border-primary/40",
    label_pl: "ZWERYFIKOWANE",
    label_en: "VERIFIED"
  },
  [InfoPostStatus.pending]: {
    icon: TriangleAlert,
    className: "bg-chart-3/20 text-chart-3 border border-chart-3/50",
    label_pl: "OCZEKUJĄCE",
    label_en: "PENDING"
  },
  [InfoPostStatus.disputed]: {
    icon: Flag,
    className: "bg-destructive/20 text-accent border border-destructive/40",
    label_pl: "KWESTIONOWANE",
    label_en: "DISPUTED",
    pulse: true
  }
};
function trustScoreColor(score) {
  if (score >= 80) return "text-primary";
  if (score <= 20) return "text-accent";
  return "text-chart-3";
}
function formatTimestamp(ts) {
  const ms = Number(ts / 1000000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
const FILTER_OPTIONS = [
  { value: "all", label_pl: "Wszystkie", label_en: "All" },
  {
    value: InfoPostStatus.verified,
    label_pl: "Zweryfikowane",
    label_en: "Verified"
  },
  {
    value: InfoPostStatus.pending,
    label_pl: "Oczekujące",
    label_en: "Pending"
  },
  {
    value: InfoPostStatus.disputed,
    label_pl: "Kwestionowane",
    label_en: "Disputed"
  }
];
function PostCard({
  post,
  language,
  onVote,
  isVoting,
  isNewAccount
}) {
  const { t } = useTranslation();
  const [detailOpen, setDetailOpen] = reactExports.useState(false);
  const cfg = STATUS_CONFIG[post.status];
  const StatusIcon = cfg.icon;
  const trustScore = Number(post.aiTrustScore);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        layout: true,
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        className: "elevated-card p-4 space-y-3 cursor-pointer hover:bg-muted/10 transition-smooth",
        onClick: () => setDetailOpen(true),
        "data-ocid": `info-post-${post.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-sm font-bold text-foreground leading-snug min-w-0", children: post.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: `shrink-0 rounded-none font-mono text-[10px] flex items-center gap-1 ${cfg.className} ${cfg.pulse ? "alert-pulse" : ""}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { size: 10 }),
                  language === "pl" ? cfg.label_pl : cfg.label_en
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground leading-relaxed line-clamp-2", children: post.content }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("ai_trust_score") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `font-mono text-[10px] font-bold ${trustScoreColor(trustScore)}`,
                  children: [
                    trustScore,
                    "%"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: trustScore, className: "h-1 rounded-none bg-muted" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              role: "toolbar",
              className: "flex items-center justify-between pt-1 border-t border-border",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
                  t("source"),
                  ":",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: post.source })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: formatTimestamp(post.timestamp) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "flex items-center gap-0.5 font-mono text-[10px] text-primary hover:text-primary/80 transition-smooth disabled:opacity-50",
                          onClick: () => !isNewAccount && onVote(post.id, true),
                          disabled: isVoting || isNewAccount,
                          "aria-label": t("upvote"),
                          "data-ocid": `upvote-${post.id}`,
                          children: [
                            isNewAccount ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 10 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }),
                            post.upvotes.toString()
                          ]
                        }
                      ),
                      isNewAccount && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 bottom-6 z-10 hidden group-hover:flex bg-card border border-border shadow-lg p-2 w-52", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground leading-relaxed", children: "Konto musi mieć minimum 7 dni aby głosować" }) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "flex items-center gap-0.5 font-mono text-[10px] text-accent hover:text-accent/80 transition-smooth disabled:opacity-50",
                          onClick: () => !isNewAccount && onVote(post.id, false),
                          disabled: isVoting || isNewAccount,
                          "aria-label": t("downvote"),
                          "data-ocid": `downvote-${post.id}`,
                          children: [
                            isNewAccount ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 10 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 }),
                            post.downvotes.toString()
                          ]
                        }
                      ),
                      isNewAccount && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 bottom-6 z-10 hidden group-hover:flex bg-card border border-border shadow-lg p-2 w-52", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground leading-relaxed", children: "Konto musi mieć minimum 7 dni aby głosować" }) })
                    ] })
                  ] })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: detailOpen, onOpenChange: setDetailOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border rounded-none max-w-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground pr-6", children: post.title }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            className: `rounded-none font-mono text-[10px] flex items-center gap-1 ${cfg.className}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { size: 10 }),
              language === "pl" ? cfg.label_pl : cfg.label_en
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1", children: t("full_content") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground leading-relaxed", children: post.content })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("ai_trust_score") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `font-mono text-sm font-bold ${trustScoreColor(trustScore)}`,
                children: [
                  trustScore,
                  "%"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Progress,
            {
              value: trustScore,
              className: "h-1.5 rounded-none bg-muted"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 pt-2 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("source") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground", children: post.source })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("timestamp") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground", children: formatTimestamp(post.timestamp) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex items-center gap-1 font-mono text-xs text-primary hover:text-primary/80 transition-smooth border border-primary/40 px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed",
                onClick: () => !isNewAccount && onVote(post.id, true),
                disabled: isNewAccount,
                "aria-label": t("upvote"),
                "data-ocid": `modal-upvote-${post.id}`,
                children: [
                  isNewAccount ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 10 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }),
                  t("upvote"),
                  " (",
                  post.upvotes.toString(),
                  ")"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex items-center gap-1 font-mono text-xs text-accent hover:text-accent/80 transition-smooth border border-accent/40 px-3 py-1.5 disabled:opacity-50 disabled:cursor-not-allowed",
                onClick: () => !isNewAccount && onVote(post.id, false),
                disabled: isNewAccount,
                "aria-label": t("downvote"),
                "data-ocid": `modal-downvote-${post.id}`,
                children: [
                  isNewAccount ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 10 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 }),
                  t("downvote"),
                  " (",
                  post.downvotes.toString(),
                  ")"
                ]
              }
            )
          ] }),
          isNewAccount && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Konto musi mieć minimum 7 dni aby głosować" })
        ] })
      ] })
    ] }) })
  ] });
}
const SKELETON_IDS = ["sk1", "sk2", "sk3", "sk4"];
function InfoPage() {
  const { t, language } = useTranslation();
  const [filterStatus, setFilterStatus] = reactExports.useState(
    "all"
  );
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({ title: "", content: "", source: "" });
  const { data: posts, isLoading } = useListInfoPosts();
  const createPost = useCreateInfoPost();
  const votePost = useVoteInfoPost();
  const { data: isNewAccountRaw } = useIsNewAccount();
  const isNewAccount = isNewAccountRaw ?? false;
  const filtered = (posts == null ? void 0 : posts.filter((p) => filterStatus === "all" || p.status === filterStatus)) ?? [];
  const handleVote = (postId, isUpvote) => {
    votePost.mutate(
      { postId, isUpvote },
      {
        onError: () => ue.error(language === "pl" ? "Błąd głosowania" : "Vote error")
      }
    );
  };
  const handleCreate = () => {
    if (!form.title || !form.content) {
      ue.error(
        language === "pl" ? "Tytuł i treść są wymagane" : "Title and content are required"
      );
      return;
    }
    createPost.mutate(form, {
      onSuccess: () => {
        ue.success(
          language === "pl" ? "Post dodany pomyślnie" : "Post added successfully"
        );
        setCreateOpen(false);
        setForm({ title: "", content: "", source: "" });
      },
      onError: () => ue.error(language === "pl" ? "Błąd tworzenia" : "Creation error")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4 overflow-auto h-full", "data-ocid": "info-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16, className: "text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg tracking-wider uppercase text-foreground", children: t("info_title") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "rounded-none bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider",
          onClick: () => setCreateOpen(true),
          "data-ocid": "create-post-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1" }),
            t("create_post")
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 flex-wrap", children: FILTER_OPTIONS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setFilterStatus(f.value),
        className: `font-mono text-[10px] uppercase px-2 py-0.5 border transition-smooth ${filterStatus === f.value ? "bg-primary/10 border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`,
        "data-ocid": `info-filter-${f.value}`,
        children: language === "pl" ? f.label_pl : f.label_en
      },
      f.value
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "info-list-loading", children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-none bg-muted/30" }, id)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 space-y-3",
        "data-ocid": "info-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 32, className: "text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: t("no_posts") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground", children: t("create_first_post") })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "info-list", children: filtered.map((post) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      PostCard,
      {
        post,
        language,
        onVote: handleVote,
        isVoting: votePost.isPending,
        isNewAccount
      },
      post.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: createOpen, onOpenChange: setCreateOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border rounded-none max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground", children: t("create_post") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground", children: [
            t("post_title"),
            " *"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: "rounded-none border-input font-mono text-xs",
              placeholder: language === "pl" ? "Krótki, opisowy tytuł..." : "Short, descriptive title...",
              value: form.title,
              onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
              "data-ocid": "post-title-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground", children: [
            t("post_content"),
            " *"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              className: "rounded-none border-input font-mono text-xs resize-none",
              rows: 5,
              placeholder: language === "pl" ? "Szczegółowy opis sytuacji lub informacji..." : "Detailed description of the situation or information...",
              value: form.content,
              onChange: (e) => setForm((f) => ({ ...f, content: e.target.value })),
              "data-ocid": "post-content-textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground", children: t("post_source") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: "rounded-none border-input font-mono text-xs",
              placeholder: "UNHCR-UA-2026 / USER-ID / NGO-NAME",
              value: form.source,
              onChange: (e) => setForm((f) => ({ ...f, source: e.target.value })),
              "data-ocid": "post-source-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              className: "flex-1 rounded-none border border-border font-mono text-xs uppercase",
              onClick: () => setCreateOpen(false),
              children: t("cancel")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "flex-1 rounded-none bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider",
              onClick: handleCreate,
              disabled: createPost.isPending,
              "data-ocid": "create-post-submit",
              children: createPost.isPending ? t("loading") : t("submit")
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
export {
  InfoPage as default
};
