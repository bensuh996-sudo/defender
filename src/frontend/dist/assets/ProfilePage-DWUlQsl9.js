const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-BOQHVFTm.js","assets/index-CoX6Df7O.js","assets/index-BVaV0fEp.css"])))=>i.map(i=>d[i]);
import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, f as useComposedRefs, e as cn, u as useTranslation, q as useUser, P as Package, F as FileText, S as Shield, a as Button, m as motion, B as Badge, b as LoaderCircle, T as TriangleAlert, X, _ as __vitePreload } from "./index-CoX6Df7O.js";
import { c as ReputationTier, F as FlagSeverity } from "./backend.d-B28cjpDP.js";
import { n as Presence, P as Primitive, l as useControllableState, k as composeEventHandlers, h as createContextScope, y as useMyProfile, z as useListResources, e as useListInfoPosts, b as useIsNewAccount, A as useMyReputationLog, B as useMyFlags, C as useMyEndorsements, D as useMyEndorsementsGiven, E as useGetAnomalyReports, F as useGetPendingVerifiedApplications, G as useAnalyzeActivityPatterns, H as useRequestVerified, J as useResolveAnomalyReport, K as AnomalyStatus, L as useApproveVerified, M as useRejectVerified, V as VerifiedApplicationStatus, N as useFlagUser, T as Textarea, O as useEndorseUser, Q as AnomalySeverity, R as AnomalyPattern } from "./useQueries-DohLkCbc.js";
import { u as usePrevious, a as useSize } from "./index-D16PABPS.js";
import { C as Check, S as Star } from "./star-DelrcPfx.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as Label } from "./label-C3LI1IzE.js";
import { S as Skeleton, P as Plus } from "./skeleton-DKDEm5x5.js";
import { C as CircleCheckBig, a as ChevronUp, u as ue } from "./index-DXtTWJg8.js";
import { F as Flag } from "./index-BOQHVFTm.js";
import { C as Clock } from "./clock-CPoTDhL_.js";
import { A as Activity, R as RefreshCw } from "./refresh-cw-DcAgOH_W.js";
import { C as ChevronDown } from "./chevron-down-Ywy4THgF.js";
import { A as AnimatePresence } from "./index-DAcEkptp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode$1);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
const VERIFIED_SCORE_THRESHOLD = 700;
const ENDORSEMENTS_REQUIRED = 2;
const TIER_CONFIG = {
  [ReputationTier.bronze]: {
    label_pl: "Brązowy",
    label_en: "Bronze",
    color: "text-[oklch(0.65_0.06_55)]",
    borderColor: "border-[oklch(0.65_0.06_55)]",
    barColor: "bg-[oklch(0.65_0.06_55)]",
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
    max: 700
  },
  verified: {
    label_pl: "Zweryfikowany",
    label_en: "Verified",
    color: "text-cyan-400",
    borderColor: "border-cyan-400",
    barColor: "bg-cyan-400",
    min: 700,
    max: 1e3
  }
};
const ANOMALY_PATTERN_LABELS = {
  [AnomalyPattern.massSubmission]: "Masowe zgłoszenia",
  [AnomalyPattern.identicalContent]: "Identyczne treści",
  [AnomalyPattern.simultaneousActivation]: "Jednoczesna aktywacja",
  [AnomalyPattern.coordinatedAttack]: "Skoordynowany atak"
};
const ANOMALY_SEVERITY_CONFIG = {
  [AnomalySeverity.low]: {
    label: "LOW",
    color: "text-primary",
    border: "border-primary/40",
    bg: "bg-primary/10"
  },
  [AnomalySeverity.medium]: {
    label: "MEDIUM",
    color: "text-chart-3",
    border: "border-chart-3/40",
    bg: "bg-chart-3/10"
  },
  [AnomalySeverity.high]: {
    label: "HIGH",
    color: "text-accent",
    border: "border-accent/40",
    bg: "bg-accent/10"
  },
  [AnomalySeverity.critical]: {
    label: "CRITICAL",
    color: "text-destructive",
    border: "border-destructive/40",
    bg: "bg-destructive/10"
  }
};
const ANOMALY_STATUS_CONFIG = {
  [AnomalyStatus.open]: {
    label: "OTWARTE",
    color: "text-destructive",
    border: "border-destructive/40"
  },
  [AnomalyStatus.investigating]: {
    label: "W TRAKCIE",
    color: "text-chart-3",
    border: "border-chart-3/40"
  },
  [AnomalyStatus.resolved]: {
    label: "ROZWIĄZANE",
    color: "text-primary",
    border: "border-primary/40"
  }
};
const FLAG_STATUS_CONFIG = {
  pending: {
    label_pl: "Oczekujące",
    label_en: "Pending",
    color: "text-chart-3",
    border: "border-chart-3/40"
  },
  confirmed: {
    label_pl: "Potwierdzone",
    label_en: "Confirmed",
    color: "text-destructive",
    border: "border-destructive/40"
  },
  overturned: {
    label_pl: "Odwołane",
    label_en: "Overturned",
    color: "text-primary",
    border: "border-primary/40"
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
function formatDateShort(ts) {
  const ms = Number(ts / 1000000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function truncatePrincipal(p) {
  if (p.length <= 20) return p;
  return `${p.slice(0, 12)}...${p.slice(-6)}`;
}
function unlockDate(createdAt) {
  const ms = Number(createdAt / 1000000n) + 7 * 24 * 60 * 60 * 1e3;
  return new Date(ms).toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}
function isGoldOrVerified(tier) {
  return tier === ReputationTier.gold || tier === "verified";
}
function isVerifiedTier(tier) {
  return tier === "verified";
}
function VerifiedBadge({ size = "sm" }) {
  const sizeClasses = {
    xs: "text-[9px] px-1.5 py-0.5 gap-0.5",
    sm: "text-[10px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-1 gap-1.5"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center font-mono uppercase tracking-widest font-bold border rounded-none border-cyan-400/60 bg-cyan-400/10 text-cyan-400 ${sizeClasses[size]}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: size === "xs" ? 9 : size === "sm" ? 10 : 12 }),
        "VERIFIED"
      ]
    }
  );
}
function FlagDialog({ open, onClose, targetPrincipal }) {
  const flagUser = useFlagUser();
  const [reason, setReason] = reactExports.useState("");
  const [severity, setSeverity] = reactExports.useState(FlagSeverity.medium);
  const [confirmed, setConfirmed] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const handleSubmit = async (e) => {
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
      const { Principal } = await __vitePreload(async () => {
        const { Principal: Principal2 } = await import("./index-BOQHVFTm.js").then((n) => n.i);
        return { Principal: Principal2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      const targetId = Principal.fromText(targetPrincipal);
      await flagUser.mutateAsync({ targetId, reason: reason.trim(), severity });
      ue.success(
        "Zgłoszenie złożone. Pamiętaj — fałszywe zgłoszenia skutkują utratą -10 pkt reputacji.",
        { duration: 5e3 }
      );
      setReason("");
      setSeverity(FlagSeverity.medium);
      setConfirmed(false);
      onClose();
    } catch {
      setError("Błąd podczas składania zgłoszenia. Spróbuj ponownie.");
    }
  };
  const severityOptions = [
    { value: FlagSeverity.low, label_pl: "Niski" },
    { value: FlagSeverity.medium, label_pl: "Średni" },
    { value: FlagSeverity.high, label_pl: "Wysoki" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border border-border max-w-md p-0 rounded-none",
      "data-ocid": "flag-user-dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "px-5 pt-5 pb-3 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { size: 14, className: "text-accent" }),
              "Zgłoś użytkownika"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: onClose,
                className: "text-muted-foreground hover:text-foreground h-7 w-7",
                "aria-label": "Zamknij",
                "data-ocid": "flag-dialog-close-button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground mt-1", children: truncatePrincipal(targetPrincipal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "px-5 py-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
              "Powód zgłoszenia ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: reason,
                onChange: (e) => setReason(e.target.value.slice(0, 500)),
                className: "font-mono text-xs bg-background border-input focus:border-accent/50 rounded-none resize-none",
                placeholder: "Opisz powód zgłoszenia (max 500 znaków)...",
                rows: 3,
                "data-ocid": "flag-reason-textarea"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[9px] text-muted-foreground text-right", children: [
              reason.length,
              "/500"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Poziom zagrożenia" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: severityOptions.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSeverity(opt.value),
                className: `flex-1 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-smooth ${severity === opt.value ? "bg-accent/10 border-accent text-accent" : "border-border text-muted-foreground hover:border-muted-foreground/60 hover:text-foreground"}`,
                "data-ocid": `flag-severity-${opt.value}`,
                children: opt.label_pl
              },
              opt.value
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 bg-destructive/10 border border-destructive/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                id: "flag-confirm",
                checked: confirmed,
                onCheckedChange: (v) => setConfirmed(!!v),
                className: "mt-0.5 shrink-0 rounded-none border-destructive/50 data-[state=checked]:bg-destructive data-[state=checked]:border-destructive",
                "data-ocid": "flag-confirm-checkbox"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: "flag-confirm",
                className: "font-mono text-[10px] text-muted-foreground leading-relaxed cursor-pointer",
                children: [
                  "Rozumiem, że fałszywe zgłoszenia skutkują utratą",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-bold", children: "-10 pkt reputacji" }),
                  ". Zgłaszam w dobrej wierze."
                ]
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2",
              "data-ocid": "flag-error-state",
              children: error
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: flagUser.isPending,
                className: "flex-1 font-mono text-xs uppercase tracking-widest rounded-none bg-destructive hover:bg-destructive/90 text-destructive-foreground",
                "data-ocid": "flag-submit-button",
                children: flagUser.isPending ? "Wysyłanie..." : "Złóż zgłoszenie"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                className: "font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground",
                "data-ocid": "flag-cancel-button",
                children: "Anuluj"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function EndorseDialog({
  open,
  onClose,
  targetPrincipal,
  targetUsername,
  targetTier,
  targetScore
}) {
  const endorseUser = useEndorseUser();
  const [message, setMessage] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await endorseUser.mutateAsync({
        targetId: targetPrincipal,
        message: message.trim()
      });
      ue.success(
        `Poświadczenie dla ${targetUsername} zostało złożone. Wymaga on/ona łącznie ${ENDORSEMENTS_REQUIRED} poświadczeń od GOLD/VERIFIED.`,
        { duration: 6e3 }
      );
      setMessage("");
      onClose();
    } catch {
      setError("Błąd podczas składania poświadczenia. Spróbuj ponownie.");
    }
  };
  const tierLabel = isVerifiedTier(targetTier) ? "VERIFIED" : targetTier.toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border border-cyan-400/30 max-w-md p-0 rounded-none",
      "data-ocid": "endorse-user-dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-5 pt-5 pb-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-mono text-sm uppercase tracking-widest text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 14, className: "text-cyan-400" }),
            "Poświadcz użytkownika"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground h-7 w-7",
              "aria-label": "Zamknij",
              "data-ocid": "endorse-dialog-close-button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "px-5 py-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-cyan-400/5 border border-cyan-400/20 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-foreground", children: targetUsername }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-cyan-400 border border-cyan-400/40 px-1.5 py-0.5 uppercase", children: tierLabel })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 10, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
                targetScore,
                " pkt reputacji"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] text-muted-foreground", children: truncatePrincipal(targetPrincipal) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 bg-primary/5 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-foreground/80 leading-relaxed", children: [
            "Poświadczenie to Twoje osobiste świadectwo wiarygodności tego użytkownika. Wymaga",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cyan-400 font-bold", children: [
              ENDORSEMENTS_REQUIRED,
              " poświadczeń"
            ] }),
            " ",
            "od użytkowników GOLD/VERIFIED, aby otrzymać status VERIFIED."
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Krótki komentarz (opcjonalny, max 200 znaków)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: message,
                onChange: (e) => setMessage(e.target.value.slice(0, 200)),
                className: "font-mono text-xs bg-background border-input focus:border-cyan-400/50 rounded-none resize-none",
                placeholder: "Dlaczego poświadczasz tego użytkownika?",
                rows: 2,
                "data-ocid": "endorse-message-textarea"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[9px] text-muted-foreground text-right", children: [
              message.length,
              "/200"
            ] })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[11px] text-destructive border border-destructive/30 bg-destructive/10 px-3 py-2",
              "data-ocid": "endorse-error-state",
              children: error
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: endorseUser.isPending,
                className: "flex-1 font-mono text-xs uppercase tracking-widest rounded-none bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/40",
                "data-ocid": "endorse-confirm-button",
                children: endorseUser.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin" }),
                  " Wysyłanie..."
                ] }) : "Złóż poświadczenie"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                className: "font-mono text-xs uppercase tracking-widest rounded-none border-border text-muted-foreground hover:text-foreground",
                "data-ocid": "endorse-cancel-button",
                children: "Anuluj"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function AnomalyReportItem({
  report,
  isVerified,
  idx
}) {
  const resolveReport = useResolveAnomalyReport();
  const [resolveOpen, setResolveOpen] = reactExports.useState(false);
  const [resolutionText, setResolutionText] = reactExports.useState("");
  const sevCfg = ANOMALY_SEVERITY_CONFIG[report.severity];
  const statusCfg = ANOMALY_STATUS_CONFIG[report.status];
  const handleResolve = async () => {
    if (!resolutionText.trim()) return;
    try {
      await resolveReport.mutateAsync({
        id: report.id,
        resolution: resolutionText.trim()
      });
      ue.success("Raport oznaczony jako rozwiązany.");
      setResolveOpen(false);
      setResolutionText("");
    } catch {
      ue.error("Błąd podczas oznaczania raportu.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -6 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: idx * 0.05 },
      className: "border border-border p-3 space-y-2",
      "data-ocid": `anomaly-report-item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] font-bold text-foreground uppercase tracking-wider", children: ANOMALY_PATTERN_LABELS[report.patternType] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-[9px] border px-1.5 py-0.5 ${sevCfg.color} ${sevCfg.border} ${sevCfg.bg}`,
                children: sevCfg.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-[9px] border px-1.5 py-0.5 ${statusCfg.color} ${statusCfg.border}`,
                children: statusCfg.label
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 10, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-muted-foreground", children: [
              report.affectedPrincipals.length,
              " principals"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-foreground/70 leading-relaxed", children: report.details }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: formatDateShort(report.detectedAt) })
          ] }),
          isVerified && report.status !== AnomalyStatus.resolved && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: !resolveOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "font-mono text-[9px] uppercase tracking-wider rounded-none border-primary/40 text-primary hover:bg-primary/10 h-6 px-2",
              onClick: () => setResolveOpen(true),
              "data-ocid": `anomaly-resolve-button.${idx + 1}`,
              children: "Oznacz jako rozwiązane"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: resolutionText,
                onChange: (e) => setResolutionText(e.target.value.slice(0, 200)),
                className: "font-mono text-[10px] bg-background border border-border text-foreground px-2 h-6 w-36 focus:border-primary/50 outline-none",
                placeholder: "Notatka rozwiązania...",
                "data-ocid": `anomaly-resolution-input.${idx + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "rounded-none bg-primary/10 hover:bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] h-6 px-2",
                onClick: handleResolve,
                disabled: resolveReport.isPending || !resolutionText.trim(),
                "data-ocid": `anomaly-resolve-confirm-button.${idx + 1}`,
                children: resolveReport.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 10, className: "animate-spin" }) : "OK"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "rounded-none text-muted-foreground h-6 w-6 p-0",
                onClick: () => setResolveOpen(false),
                "data-ocid": `anomaly-resolve-cancel-button.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
              }
            )
          ] }) })
        ] }),
        report.resolution && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[9px] text-primary border-t border-border pt-1.5 mt-1", children: [
          "Rozwiązanie: ",
          report.resolution
        ] })
      ]
    }
  );
}
function VerifiedApplicationItem({
  app,
  idx
}) {
  const approveVerified = useApproveVerified();
  const rejectVerified = useRejectVerified();
  const [rejectOpen, setRejectOpen] = reactExports.useState(false);
  const [rejectReason, setRejectReason] = reactExports.useState("");
  const handleApprove = async () => {
    try {
      await approveVerified.mutateAsync(app.applicantId);
      ue.success("Wniosek VERIFIED zatwierdzony.");
    } catch {
      ue.error("Błąd podczas zatwierdzania.");
    }
  };
  const handleReject = async () => {
    if (!rejectReason.trim()) return;
    try {
      await rejectVerified.mutateAsync({
        applicantId: app.applicantId,
        reason: rejectReason.trim()
      });
      ue.success("Wniosek odrzucony.");
      setRejectOpen(false);
      setRejectReason("");
    } catch {
      ue.error("Błąd podczas odrzucania.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "border border-border p-3 space-y-2",
      "data-ocid": `verified-app-item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-foreground break-all", children: truncatePrincipal(app.applicantId) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-muted-foreground", children: [
              "Reputacja:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent", children: [
                app.reputationScore,
                " pkt"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-muted-foreground", children: [
              "Poświadczenia:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cyan-400", children: [
                Number(app.endorsementsCount),
                "/",
                ENDORSEMENTS_REQUIRED
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-muted-foreground", children: [
              "Złożono: ",
              formatDateShort(app.appliedAt)
            ] })
          ] })
        ] }),
        app.status === VerifiedApplicationStatus.pending && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 shrink-0", children: !rejectOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "rounded-none bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 font-mono text-[9px] h-6 px-2",
              onClick: handleApprove,
              disabled: approveVerified.isPending,
              "data-ocid": `verified-app-approve-button.${idx + 1}`,
              children: approveVerified.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 10, className: "animate-spin" }) : "Zatwierdź"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "rounded-none border-destructive/40 text-accent hover:bg-destructive/10 font-mono text-[9px] h-6 px-2",
              onClick: () => setRejectOpen(true),
              "data-ocid": `verified-app-reject-open-button.${idx + 1}`,
              children: "Odrzuć"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: rejectReason,
              onChange: (e) => setRejectReason(e.target.value.slice(0, 300)),
              className: "font-mono text-[10px] bg-background border border-border text-foreground px-2 h-6 w-32 focus:border-destructive/50 outline-none",
              placeholder: "Powód odrzucenia...",
              "data-ocid": `verified-app-reject-reason-input.${idx + 1}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "rounded-none bg-destructive/10 hover:bg-destructive/20 text-accent border border-destructive/40 font-mono text-[9px] h-6 px-2",
              onClick: handleReject,
              disabled: rejectVerified.isPending || !rejectReason.trim(),
              "data-ocid": `verified-app-reject-confirm-button.${idx + 1}`,
              children: rejectVerified.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 10, className: "animate-spin" }) : "OK"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "rounded-none text-muted-foreground h-6 w-6 p-0",
              onClick: () => setRejectOpen(false),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
            }
          )
        ] }) })
      ] })
    }
  );
}
function ProfilePage() {
  const { t, language } = useTranslation();
  const { user: localUser } = useUser();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: resources } = useListResources();
  const { data: infoPosts } = useListInfoPosts();
  const { data: isNewRaw } = useIsNewAccount();
  const { data: repLog = [] } = useMyReputationLog();
  const { data: myFlags = [] } = useMyFlags();
  const { data: endorsementsReceived = [] } = useMyEndorsements();
  const { data: endorsementsGiven = [] } = useMyEndorsementsGiven();
  const { data: anomalyReports = [], refetch: refetchAnomalyReports } = useGetAnomalyReports();
  const { data: pendingVerifiedApps = [] } = useGetPendingVerifiedApplications();
  const analyzePatterns = useAnalyzeActivityPatterns();
  const requestVerified = useRequestVerified();
  const [flagDialogOpen, setFlagDialogOpen] = reactExports.useState(false);
  const [endorseDialogOpen, setEndorseDialogOpen] = reactExports.useState(false);
  const [threatSectionOpen, setThreatSectionOpen] = reactExports.useState(false);
  const [verifiedAppSectionOpen, setVerifiedAppSectionOpen] = reactExports.useState(false);
  const [hasAppliedVerified, setHasAppliedVerified] = reactExports.useState(false);
  const isNew = isNewRaw ?? false;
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
  const isEffectivelyVerified = reputationScore >= VERIFIED_SCORE_THRESHOLD && isVerifiedTier(tier);
  const isGold = tier === ReputationTier.gold;
  const canSeeThreats = isGoldOrVerified(tier) || isGold;
  const canManageVerified = isEffectivelyVerified;
  const accountAgeDays = createdAt ? Math.floor(
    (Date.now() - Number(createdAt / 1000000n)) / (1e3 * 60 * 60 * 24)
  ) : null;
  const isAtVerifiedThreshold = reputationScore >= VERIFIED_SCORE_THRESHOLD && !isEffectivelyVerified;
  const tierKey = isEffectivelyVerified ? "verified" : tier;
  const tierCfg = TIER_CONFIG[tierKey] ?? TIER_CONFIG[ReputationTier.bronze];
  const tierProgress = isEffectivelyVerified ? 100 : tier === ReputationTier.gold ? Math.min(
    (reputationScore - 500) / (VERIFIED_SCORE_THRESHOLD - 500) * 100,
    100
  ) : Math.min(
    (reputationScore - tierCfg.min) / (tierCfg.max - tierCfg.min) * 100,
    100
  );
  const pointsToNextTier = isEffectivelyVerified ? 0 : tier === ReputationTier.gold ? Math.max(0, VERIFIED_SCORE_THRESHOLD - reputationScore) : tier === ReputationTier.silver ? Math.max(0, 500 - reputationScore) : Math.max(0, 100 - reputationScore);
  const nextTierLabel = isEffectivelyVerified ? null : tier === ReputationTier.gold ? "VERIFIED" : tier === ReputationTier.silver ? "ZŁOTY" : "SREBRNY";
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
      id: "flags-received",
      icon: Flag,
      value: myFlags.length,
      label_pl: "Zgłoszenia",
      label_en: "Flags",
      color: "text-destructive"
    }
  ];
  const handleRunAnalysis = async () => {
    try {
      await analyzePatterns.mutateAsync();
      ue.success("Analiza anomalii zakończona. Sprawdź wyniki poniżej.");
    } catch {
      ue.error("Błąd podczas analizy. Spróbuj ponownie.");
    }
  };
  const handleRequestVerified = async () => {
    try {
      await requestVerified.mutateAsync();
      setHasAppliedVerified(true);
      ue.success(
        "Wniosek o status VERIFIED złożony. Czekaj na poświadczenia od użytkowników GOLD/VERIFIED.",
        { duration: 7e3 }
      );
    } catch {
      ue.error("Błąd podczas składania wniosku.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 space-y-4 overflow-auto h-full",
      "data-ocid": "profile-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border pb-3 flex items-center justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg tracking-wider uppercase text-foreground", children: t("profile_title") }),
            isEffectivelyVerified && /* @__PURE__ */ jsxRuntimeExports.jsx(VerifiedBadge, { size: "sm" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            (isGold || isEffectivelyVerified) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "rounded-none border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5",
                onClick: () => setEndorseDialogOpen(true),
                "data-ocid": "endorse-user-open-modal-button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 11 }),
                  "Poświadcz"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "rounded-none border-destructive/40 text-accent hover:bg-destructive/10 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5",
                onClick: () => setFlagDialogOpen(true),
                "data-ocid": "flag-user-open-modal-button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { size: 11 }),
                  "Zgłoś użytkownika"
                ]
              }
            )
          ] })
        ] }),
        isNew && createdAt && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            className: "border border-primary/40 bg-primary/10 p-4 space-y-2",
            "data-ocid": "new-account-callout",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-primary rounded-full animate-pulse" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-primary uppercase tracking-widest", children: "NOWE KONTO" }),
                accountAgeDays !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "rounded-none bg-primary/20 text-primary border border-primary/40 font-mono text-[9px]", children: [
                  accountAgeDays,
                  " ",
                  accountAgeDays === 1 ? "dzień" : "dni"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-foreground/80 leading-relaxed", children: [
                "Twoje konto ma mniej niż 7 dni. Nie możesz tworzyć alertów ani głosować na weryfikacje do",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold", children: unlockDate(createdAt) }),
                ". Możesz czytać, pisać wiadomości i zgłaszać zasoby."
              ] })
            ]
          }
        ),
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
                      className: `w-16 h-16 border flex items-center justify-center ${tierCfg.borderColor} bg-card ${isEffectivelyVerified ? "shadow-[0_0_12px_oklch(0.7_0.18_200/0.3)]" : ""}`,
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
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground tracking-wider", children: username }),
                        isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "rounded-none bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] uppercase tracking-wider", children: "NOWE KONTO" }),
                        isEffectivelyVerified && /* @__PURE__ */ jsxRuntimeExports.jsx(VerifiedBadge, { size: "xs" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground mt-0.5", children: truncatePrincipal(principalText) })
                    ] }),
                    isEffectivelyVerified ? /* @__PURE__ */ jsxRuntimeExports.jsx(VerifiedBadge, { size: "sm" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: `rounded-none font-mono text-[10px] border bg-transparent shrink-0 ${tierCfg.color} ${tierCfg.borderColor}`,
                        children: language === "pl" ? tierCfg.label_pl : tierCfg.label_en
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-3 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: t("reputation_score") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14, className: "text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-lg font-bold text-foreground", children: reputationScore })
                      ] })
                    ] }),
                    accountAgeDays !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-border pl-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: "Wiek konta" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11, className: "text-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-foreground", children: [
                          accountAgeDays,
                          " ",
                          accountAgeDays === 1 ? "dzień" : "dni"
                        ] })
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
                    isEffectivelyVerified ? "VERIFIED" : language === "pl" ? tierCfg.label_pl : tierCfg.label_en
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-mono text-[10px] font-bold ${tierCfg.color}`,
                      children: isEffectivelyVerified ? `${reputationScore} pts — VERIFIED` : nextTierLabel ? `${reputationScore} / ${tier === ReputationTier.gold ? VERIFIED_SCORE_THRESHOLD : tierCfg.max} — ${pointsToNextTier} do ${nextTierLabel}` : `${reputationScore} pts`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { width: 0 },
                    animate: { width: `${tierProgress}%` },
                    transition: { delay: 0.3, duration: 0.7 },
                    className: `h-full ${tierCfg.barColor} ${isEffectivelyVerified ? "shadow-[0_0_6px_oklch(0.7_0.18_200/0.5)]" : ""}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-[9px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "BRONZE (0)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "SILVER (100)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "GOLD (500)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cyan-400", children: "VERIFIED (700)" })
                ] })
              ] })
            ]
          }
        ),
        isAtVerifiedThreshold && !isEffectivelyVerified && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.98 },
            animate: { opacity: 1, scale: 1 },
            className: "border border-cyan-400/40 bg-cyan-400/5 p-4 space-y-3",
            "data-ocid": "verified-application-panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 16, className: "text-cyan-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest", children: "Wymagana weryfikacja VERIFIED" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-foreground/80 leading-relaxed", children: [
                "Masz",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cyan-400 font-bold", children: [
                  reputationScore,
                  " pkt"
                ] }),
                " ",
                "— osiągnąłeś próg ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: "700 pkt" }),
                ". Aby uzyskać status VERIFIED potrzebujesz",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cyan-400 font-bold", children: [
                  ENDORSEMENTS_REQUIRED,
                  " poświadczeń"
                ] }),
                " ",
                "od użytkowników GOLD/VERIFIED oraz ręcznej akceptacji."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: ["slot-a", "slot-b"].slice(0, ENDORSEMENTS_REQUIRED).map((slotKey, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-5 h-5 border flex items-center justify-center ${i < endorsementsReceived.length ? "border-cyan-400 bg-cyan-400/20" : "border-border"}`,
                    children: i < endorsementsReceived.length && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 10, className: "text-cyan-400" })
                  },
                  slotKey
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
                  endorsementsReceived.length,
                  "/",
                  ENDORSEMENTS_REQUIRED,
                  " poświadczeń"
                ] })
              ] }),
              hasAppliedVerified ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 p-2 border border-chart-3/40 bg-chart-3/10",
                  "data-ocid": "verified-application-status",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "text-chart-3 animate-spin" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-chart-3 uppercase tracking-wider", children: "Wniosek w toku — oczekuje na poświadczenie" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "rounded-none bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 font-mono text-xs uppercase tracking-widest w-full sm:w-auto",
                  onClick: handleRequestVerified,
                  disabled: requestVerified.isPending,
                  "data-ocid": "request-verified-button",
                  children: requestVerified.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin" }),
                    "Wysyłanie..."
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 12 }),
                    "Złóż wniosek o VERIFIED"
                  ] })
                }
              )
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.2 },
            className: "elevated-card",
            "data-ocid": "endorsements-received-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 13, className: "text-cyan-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: "Otrzymane poświadczenia" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "rounded-none bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 font-mono text-[9px] ml-auto", children: [
                  endorsementsReceived.length,
                  "/",
                  ENDORSEMENTS_REQUIRED,
                  " do VERIFIED"
                ] })
              ] }),
              endorsementsReceived.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-8 gap-2",
                  "data-ocid": "endorsements-received-empty-state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 24, className: "text-muted-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "Brak poświadczeń — poproś użytkowników GOLD/VERIFIED" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "divide-y divide-border",
                  "data-ocid": "endorsements-received-list",
                  children: endorsementsReceived.map((e, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-4 py-3 space-y-1",
                      "data-ocid": `endorsement-received-item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground", children: truncatePrincipal(e.endorserId) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] uppercase border px-1.5 py-0.5 border-cyan-400/40 text-cyan-400", children: e.endorserTier.toUpperCase() })
                        ] }),
                        e.message && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-foreground/70 italic", children: [
                          '"',
                          e.message,
                          '"'
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9, className: "text-muted-foreground" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: formatDateShort(e.timestamp) })
                        ] })
                      ]
                    },
                    e.id.toString()
                  ))
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.25 },
            className: "elevated-card",
            "data-ocid": "endorsements-given-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 13, className: "text-chart-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: "Wydane poświadczenia" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "rounded-none bg-muted/40 text-muted-foreground border border-border font-mono text-[9px] ml-auto", children: endorsementsGiven.length })
              ] }),
              endorsementsGiven.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-6 gap-2",
                  "data-ocid": "endorsements-given-empty-state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 20, className: "text-muted-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "Nie wydano jeszcze żadnych poświadczeń" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "divide-y divide-border",
                  "data-ocid": "endorsements-given-list",
                  children: endorsementsGiven.map((e, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-4 py-2.5 space-y-1",
                      "data-ocid": `endorsement-given-item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground", children: truncatePrincipal(e.endorseeId) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9, className: "text-muted-foreground" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: formatDateShort(e.timestamp) })
                          ] })
                        ] }),
                        e.message && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-foreground/60 italic", children: [
                          '"',
                          e.message,
                          '"'
                        ] })
                      ]
                    },
                    e.id.toString()
                  ))
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.3 },
            className: "elevated-card",
            "data-ocid": "reputation-log-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: "text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: "Historia reputacji" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "rounded-none bg-muted/40 text-muted-foreground border border-border font-mono text-[9px] ml-auto", children: [
                  repLog.length,
                  " wpisów"
                ] })
              ] }),
              repLog.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-8 gap-2",
                  "data-ocid": "reputation-log-empty-state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 24, className: "text-muted-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "Brak historii reputacji" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "max-h-56 overflow-y-auto divide-y divide-border",
                  "data-ocid": "reputation-log-list",
                  children: [...repLog].sort((a, b) => Number(b.timestamp - a.timestamp)).map((entry, idx) => {
                    const amount = Number(entry.amount);
                    const isPositive = amount >= 0;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, x: -6 },
                        animate: { opacity: 1, x: 0 },
                        transition: { delay: idx * 0.03 },
                        className: "flex items-start gap-3 px-4 py-2.5 hover:bg-muted/10 transition-smooth",
                        "data-ocid": `rep-log-item.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `mt-0.5 shrink-0 w-5 h-5 border flex items-center justify-center ${isPositive ? "border-primary/50 bg-primary/10" : "border-destructive/50 bg-destructive/10"}`,
                              children: isPositive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 10, className: "text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 10, className: "text-accent" })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] text-foreground/80 leading-snug", children: entry.reason }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9, className: "text-muted-foreground" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: formatDateShort(entry.timestamp) })
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: `font-mono text-sm font-bold shrink-0 ${isPositive ? "text-primary" : "text-accent"}`,
                              children: isPositive ? `+${amount}` : amount
                            }
                          )
                        ]
                      },
                      entry.id.toString()
                    );
                  })
                }
              )
            ]
          }
        ),
        myFlags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.4 },
            className: "elevated-card",
            "data-ocid": "flags-received-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 13, className: "text-chart-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground", children: "Zgłoszenia przeciwko Tobie" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "rounded-none bg-destructive/20 text-accent border border-destructive/40 font-mono text-[9px] ml-auto", children: myFlags.length })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", "data-ocid": "flags-list", children: myFlags.map((flag, idx) => {
                const statusKey = flag.status;
                const statusCfg = FLAG_STATUS_CONFIG[statusKey] ?? FLAG_STATUS_CONFIG.pending;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-4 py-2.5 space-y-1",
                    "data-ocid": `flag-item.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] text-foreground/80 leading-snug flex-1 min-w-0", children: flag.reason }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            className: `rounded-none font-mono text-[9px] border bg-transparent shrink-0 ${statusCfg.color} ${statusCfg.border}`,
                            children: language === "pl" ? statusCfg.label_pl : statusCfg.label_en
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9, className: "text-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: formatDateShort(flag.timestamp) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground uppercase ml-2", children: flag.severity })
                      ] })
                    ]
                  },
                  flag.id.toString()
                );
              }) })
            ]
          }
        ),
        canSeeThreats && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.45 },
            className: "elevated-card",
            "data-ocid": "threat-analysis-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "w-full flex items-center gap-2 px-4 py-2.5 border-b border-border hover:bg-muted/10 transition-smooth text-left",
                  onClick: () => setThreatSectionOpen((v) => !v),
                  "data-ocid": "threat-analysis-toggle",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 13, className: "text-destructive" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground flex-1", children: "Analiza zagrożeń" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "rounded-none bg-destructive/10 text-accent border border-destructive/30 font-mono text-[9px]", children: isEffectivelyVerified ? "VERIFIED" : "GOLD" }),
                    threatSectionOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 13, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 13, className: "text-muted-foreground" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: threatSectionOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { height: 0, opacity: 0 },
                  animate: { height: "auto", opacity: 1 },
                  exit: { height: 0, opacity: 0 },
                  transition: { duration: 0.2 },
                  className: "overflow-hidden",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          className: "rounded-none bg-destructive/10 hover:bg-destructive/20 text-accent border border-destructive/40 font-mono text-xs uppercase tracking-widest flex items-center gap-2",
                          onClick: handleRunAnalysis,
                          disabled: analyzePatterns.isPending,
                          "data-ocid": "run-anomaly-analysis-button",
                          children: analyzePatterns.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-full border-2 border-accent/30 border-t-accent animate-spin" }),
                            "Analizowanie..."
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 12 }),
                            "Uruchom analizę anomalii"
                          ] })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "icon",
                          className: "text-muted-foreground hover:text-foreground h-8 w-8 rounded-none",
                          onClick: () => {
                            void refetchAnomalyReports();
                          },
                          "aria-label": "Odśwież",
                          "data-ocid": "anomaly-refresh-button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 12 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground", children: "Auto-odświeżanie co 30s" })
                    ] }),
                    analyzePatterns.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex flex-col items-center py-8 gap-3",
                        "data-ocid": "anomaly-analysis-loading-state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-10 h-10", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full border-2 border-destructive/20 animate-ping" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Activity,
                              {
                                size: 18,
                                className: "text-destructive animate-pulse"
                              }
                            ) })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: "Skanowanie wzorców aktywności..." })
                        ]
                      }
                    ) : anomalyReports.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex flex-col items-center py-8 gap-2",
                        "data-ocid": "anomaly-reports-empty-state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 24, className: "text-primary/40" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-primary uppercase tracking-widest", children: "Brak wykrytych anomalii" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] text-muted-foreground", children: "Uruchom analizę aby przeskanować aktywność sieci" })
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "anomaly-reports-list", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-muted-foreground", children: [
                        anomalyReports.length,
                        " ",
                        anomalyReports.length === 1 ? "raport" : "raporty/ów",
                        " ",
                        "anomalii"
                      ] }),
                      anomalyReports.map((report, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AnomalyReportItem,
                        {
                          report,
                          isVerified: canManageVerified,
                          idx
                        },
                        report.id.toString()
                      ))
                    ] })
                  ] })
                }
              ) })
            ]
          }
        ),
        canManageVerified && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.5 },
            className: "elevated-card",
            "data-ocid": "verified-applications-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "w-full flex items-center gap-2 px-4 py-2.5 border-b border-border hover:bg-muted/10 transition-smooth text-left",
                  onClick: () => setVerifiedAppSectionOpen((v) => !v),
                  "data-ocid": "verified-applications-toggle",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 13, className: "text-cyan-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold uppercase tracking-widest text-foreground flex-1", children: "Wnioski VERIFIED" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "rounded-none bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 font-mono text-[9px]", children: [
                      pendingVerifiedApps.length,
                      " oczekujących"
                    ] }),
                    verifiedAppSectionOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 13, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 13, className: "text-muted-foreground" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: verifiedAppSectionOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { height: 0, opacity: 0 },
                  animate: { height: "auto", opacity: 1 },
                  exit: { height: 0, opacity: 0 },
                  transition: { duration: 0.2 },
                  className: "overflow-hidden",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: pendingVerifiedApps.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center py-8 gap-2",
                      "data-ocid": "verified-apps-empty-state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ShieldCheck,
                          {
                            size: 24,
                            className: "text-muted-foreground/30"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "Brak oczekujących wniosków VERIFIED" })
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "verified-apps-list", children: pendingVerifiedApps.map(
                    (app, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      VerifiedApplicationItem,
                      {
                        app,
                        idx
                      },
                      app.id.toString()
                    )
                  ) }) })
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.55 },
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
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.6 },
            className: "elevated-card p-4",
            "data-ocid": "verification-info",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 14, className: "text-primary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5", children: "Status weryfikacji na ICP" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-foreground", children: [
                  "Tożsamość potwierdzona przez Internet Identity.",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Historia reputacji jest niezmienna i przechowywana w łańcuchu." })
                ] })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FlagDialog,
          {
            open: flagDialogOpen,
            onClose: () => setFlagDialogOpen(false),
            targetPrincipal: principalText
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EndorseDialog,
          {
            open: endorseDialogOpen,
            onClose: () => setEndorseDialogOpen(false),
            targetPrincipal: principalText,
            targetUsername: username,
            targetTier: isEffectivelyVerified ? "verified" : tier,
            targetScore: reputationScore
          }
        )
      ]
    }
  );
}
export {
  ProfilePage as default
};
