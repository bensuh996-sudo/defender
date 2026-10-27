import { d as createLucideIcon, r as reactExports, f as useComposedRefs, j as jsxRuntimeExports, e as cn, u as useTranslation, q as useUser, L as Lock, B as Badge, U as User, s as useQueryClient, S as Shield, m as motion, a as Button, T as TriangleAlert, t as Principal, w as MessageSquare } from "./index-CoX6Df7O.js";
import { l as useControllableState, P as Primitive, k as composeEventHandlers, h as createContextScope, o as useActor, b as useIsNewAccount, p as useQuery, q as useGetUnreadDirectMessageCount, r as useMutation, T as Textarea, s as useGetMyThreads, t as useGetDirectThreadMessages, v as useSendDirectMessage, w as useMarkDirectMessageRead, x as createActor } from "./useQueries-DohLkCbc.js";
import { u as usePrevious, a as useSize } from "./index-D16PABPS.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Db2a5Fk0.js";
import { A as AnimatePresence } from "./index-DAcEkptp.js";
import { C as Clock } from "./clock-CPoTDhL_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
];
const Bot = createLucideIcon("bot", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
];
const Wifi = createLucideIcon("wifi", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
function formatTimestamp(ts) {
  const ms = Number(ts / 1000000n);
  return new Date(ms).toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit"
  });
}
function formatTimestampDate(ts) {
  const ms = Number(ts / 1000000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function shortenPrincipal(p) {
  if (p.length <= 12) return p;
  return `${p.slice(0, 6)}…${p.slice(-4)}`;
}
function getInitial(p) {
  return p.slice(0, 2).toUpperCase();
}
function simulateTranslation(content) {
  return `[AI] Tłum.: ${content}`;
}
function getTabKey(name) {
  const lower = name.toLowerCase();
  if (lower.includes("logistyk") || lower.includes("logistics"))
    return "logistyka";
  if (lower.includes("wsparcie") || lower.includes("medical") || lower.includes("medyczne") || lower.includes("medyczny"))
    return "medical";
  return "ogolny";
}
const CHANNEL_TAB_CONFIG = [
  { key: "ogolny", label: "Ogólny", icon: Hash },
  { key: "logistyka", label: "Logistyka", icon: Hash },
  { key: "medical", label: "Wsparcie medyczne", icon: Hash }
];
function ChannelTypeBadge({ type }) {
  const isRestricted = type === "restricted";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      className: `font-mono text-[9px] px-1 py-0 rounded-none tracking-widest h-4 ${isRestricted ? "bg-accent/20 text-accent border border-accent/40" : "bg-primary/20 text-primary border border-primary/40"}`,
      children: isRestricted ? "RESTRICT" : "PUBLIC"
    }
  );
}
function MessageBubble({ msg, isOwn, aiTranslation }) {
  const senderText = shortenPrincipal(msg.senderId.toText());
  const initial = getInitial(msg.senderId.toText());
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex gap-2.5 ${isOwn ? "flex-row-reverse" : "flex-row"}`,
      "data-ocid": `message-${msg.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-7 h-7 shrink-0 flex items-center justify-center font-mono text-[10px] font-bold border ${isOwn ? "bg-primary/20 border-primary/50 text-primary" : "bg-muted/50 border-border text-muted-foreground"}`,
            children: initial
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex flex-col gap-1 max-w-sm ${isOwn ? "items-end" : "items-start"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-2 ${isOwn ? "flex-row-reverse" : "flex-row"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: senderText }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 font-mono text-[10px] text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9 }),
                      formatTimestamp(msg.timestamp)
                    ] }),
                    msg.isModerated && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-destructive/20 text-accent border border-destructive/40 rounded-none font-mono text-[9px] px-1 h-4 flex items-center gap-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 8 }),
                      "MOD"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `px-3 py-2 border font-mono text-xs leading-relaxed break-words ${isOwn ? "bg-primary/10 border-primary/40 text-foreground" : "bg-card border-border text-foreground"}`,
                  children: msg.content
                }
              ),
              aiTranslation && !isOwn && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-1.5 px-2 py-1.5 bg-muted/40 border border-border/60 max-w-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { size: 10, className: "text-primary mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground leading-relaxed", children: simulateTranslation(msg.content) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function MessageSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 p-4 animate-pulse", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex gap-2.5 ${i % 2 === 0 ? "flex-row-reverse" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 bg-muted/50 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-2.5 bg-muted/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 h-8 bg-muted/50" })
        ] })
      ]
    },
    i
  )) });
}
function ChannelChat({
  channel,
  channelsLoading,
  actor,
  isFetching,
  myPrincipalText,
  language,
  t
}) {
  const queryClient = useQueryClient();
  const [messageText, setMessageText] = reactExports.useState("");
  const [aiTranslation, setAiTranslation] = reactExports.useState(false);
  const messagesEndRef = reactExports.useRef(null);
  const scrollContainerRef = reactExports.useRef(null);
  const userScrolledUpRef = reactExports.useRef(false);
  const channelId = (channel == null ? void 0 : channel.id) ?? null;
  const { data: messages = [], isLoading: messagesLoading } = useQuery({
    queryKey: ["messages", channelId == null ? void 0 : channelId.toString()],
    queryFn: async () => {
      if (!actor || channelId === null) return [];
      return actor.getMessages(channelId, BigInt(0), BigInt(100));
    },
    enabled: !!actor && !isFetching && channelId !== null,
    refetchInterval: 5e3
  });
  const handleScroll = reactExports.useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    userScrolledUpRef.current = distanceFromBottom > 60;
  }, []);
  const msgCount = messages.length;
  reactExports.useEffect(() => {
    var _a;
    if (userScrolledUpRef.current) return;
    (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, [msgCount]);
  reactExports.useEffect(() => {
    userScrolledUpRef.current = false;
    setTimeout(() => {
      var _a;
      (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "instant" });
    }, 50);
  }, [channelId == null ? void 0 : channelId.toString()]);
  const sendMutation = useMutation({
    mutationFn: async (content) => {
      if (!actor || channelId === null) throw new Error("No actor or channel");
      return actor.sendMessage(channelId, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["messages", channelId == null ? void 0 : channelId.toString()]
      });
      setMessageText("");
      userScrolledUpRef.current = false;
    }
  });
  const handleSend = reactExports.useCallback(() => {
    const trimmed = messageText.trim();
    if (!trimmed || sendMutation.isPending) return;
    sendMutation.mutate(trimmed);
  }, [messageText, sendMutation]);
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  if (channelsLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSkeleton, {});
  }
  if (!channel) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center flex-1 py-16 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 18, className: "text-muted-foreground animate-pulse" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Ładowanie kanału…" : "Loading channel…" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 min-h-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-4 py-2 flex items-center gap-3 bg-card/60 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 13, className: "text-muted-foreground shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-foreground truncate", children: channel.name }),
        channel.description && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground truncate", children: channel.description })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelTypeBadge, { type: channel.channelType }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 12, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block font-mono text-[10px] text-primary uppercase tracking-widest", children: t("encrypted_badge") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: scrollContainerRef,
        onScroll: handleScroll,
        className: "flex-1 overflow-y-scroll",
        style: { WebkitOverflowScrolling: "touch" },
        "data-ocid": "channel-messages-scroll",
        children: messagesLoading || channelId !== null && !actor ? /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSkeleton, {}) : messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-full py-16 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 18, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Brak wiadomości" : "No messages yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground/60", children: language === "pl" ? "Wyślij pierwszą zaszyfrowaną wiadomość" : "Send the first encrypted message" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-ocid": "messages-area", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: messages.map((msg, i) => {
            const isOwn = msg.senderId.toText() === myPrincipalText;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  delay: Math.min(i * 0.03, 0.3),
                  duration: 0.2
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MessageBubble,
                  {
                    msg,
                    isOwn,
                    aiTranslation
                  }
                )
              },
              msg.id.toString()
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-card/40 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-4 pt-3 pb-1 flex items-center gap-3",
          "data-ocid": "ai-translation-toggle",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Bot,
              {
                size: 13,
                className: aiTranslation ? "text-primary" : "text-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Tłumaczenie AI" : "AI Translation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: aiTranslation,
                onCheckedChange: setAiTranslation,
                className: "data-[state=checked]:bg-primary scale-75",
                "aria-label": "Toggle AI translation"
              }
            ),
            aiTranslation && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                initial: { opacity: 0, x: -6 },
                animate: { opacity: 1, x: 0 },
                className: "font-mono text-[10px] text-primary",
                children: language === "pl" ? "Aktywne — tryb demo" : "Active — demo mode"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-3 flex gap-2 items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: messageText,
            onChange: (e) => setMessageText(e.target.value),
            onKeyDown: handleKeyDown,
            placeholder: t("message_placeholder"),
            rows: 2,
            disabled: channelId === null || sendMutation.isPending,
            className: "flex-1 font-mono text-xs rounded-none bg-muted/30 border-border focus:border-primary resize-none min-h-0",
            "data-ocid": `message-input-${channel.id}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSend,
            disabled: !messageText.trim() || channelId === null || sendMutation.isPending,
            size: "sm",
            className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-xs h-16 px-3 self-stretch flex items-center justify-center",
            "data-ocid": `send-message-btn-${channel.id}`,
            "aria-label": t("send_message"),
            children: sendMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 })
          }
        )
      ] })
    ] })
  ] });
}
function DmBubble({ msg, isOwn }) {
  const principal = msg.sender.toText();
  const initial = getInitial(msg.sender.toText());
  const senderText = shortenPrincipal(msg.sender.toText());
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex gap-2.5 ${isOwn ? "flex-row-reverse" : "flex-row"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-7 h-7 shrink-0 flex items-center justify-center font-mono text-[10px] font-bold border ${isOwn ? "bg-primary/20 border-primary/50 text-primary" : "bg-muted/50 border-border text-muted-foreground"}`,
            children: initial
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex flex-col gap-1 max-w-sm ${isOwn ? "items-end" : "items-start"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-2 ${isOwn ? "flex-row-reverse" : "flex-row"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: isOwn ? "Ty" : senderText }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 font-mono text-[10px] text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 9 }),
                      formatTimestamp(msg.timestamp)
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `px-3 py-2 border font-mono text-xs leading-relaxed break-words ${isOwn ? "bg-primary/10 border-primary/40 text-foreground" : "bg-card border-border text-foreground"}`,
                  children: msg.content
                }
              )
            ]
          }
        )
      ]
    },
    principal
  );
}
function ThreadView({
  otherUserPrincipal,
  myPrincipalText,
  onBack,
  language
}) {
  const [text, setText] = reactExports.useState("");
  const messagesEndRef = reactExports.useRef(null);
  const scrollContainerRef = reactExports.useRef(null);
  const userScrolledUpRef = reactExports.useRef(false);
  const queryClient = useQueryClient();
  const otherUser = (() => {
    try {
      return Principal.fromText(otherUserPrincipal);
    } catch {
      return null;
    }
  })();
  const { data: messages = [], isLoading } = useGetDirectThreadMessages(otherUser);
  const sendDm = useSendDirectMessage();
  const markRead = useMarkDirectMessageRead();
  const msgCount = messages.length;
  const handleScroll = reactExports.useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    userScrolledUpRef.current = distanceFromBottom > 60;
  }, []);
  reactExports.useEffect(() => {
    if (!messages.length) return;
    for (const msg of messages) {
      if (!msg.isRead && msg.recipient.toText() === myPrincipalText) {
        markRead.mutate(msg.id);
      }
    }
  }, [msgCount]);
  reactExports.useEffect(() => {
    var _a;
    if (userScrolledUpRef.current) return;
    (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, [msgCount]);
  reactExports.useEffect(() => {
    userScrolledUpRef.current = false;
    setTimeout(() => {
      var _a;
      (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "instant" });
    }, 50);
  }, [otherUserPrincipal]);
  const handleSend = reactExports.useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || sendDm.isPending || !otherUser) return;
    sendDm.mutate(
      { recipient: otherUser, content: trimmed },
      {
        onSuccess: () => {
          setText("");
          userScrolledUpRef.current = false;
          queryClient.invalidateQueries({
            queryKey: ["dmMessages", otherUserPrincipal]
          });
        }
      }
    );
  }, [text, sendDm, otherUser, otherUserPrincipal, queryClient]);
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 min-h-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-3 py-2 flex items-center gap-3 bg-card/60 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onBack,
          className: "p-1 text-muted-foreground hover:text-foreground transition-smooth",
          "aria-label": "Wróć do listy",
          "data-ocid": "dm-back-button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 flex items-center justify-center bg-muted/40 border border-border font-mono text-[10px] text-muted-foreground", children: getInitial(otherUserPrincipal) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-foreground", children: shortenPrincipal(otherUserPrincipal) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: language === "pl" ? "Wiadomość prywatna" : "Direct Message" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-1.5 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 11, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-primary uppercase tracking-widest hidden sm:block", children: "Prywatne" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: scrollContainerRef,
        onScroll: handleScroll,
        className: "flex-1 overflow-y-scroll",
        style: { WebkitOverflowScrolling: "touch" },
        "data-ocid": "dm-messages-scroll",
        children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSkeleton, {}) : messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-full py-16 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Brak wiadomości" : "No messages yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground/60", children: language === "pl" ? "Wyślij pierwszą prywatną wiadomość" : "Send the first private message" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-ocid": "dm-messages-area", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: messages.map((msg, i) => {
            const isOwn = msg.sender.toText() === myPrincipalText;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  delay: Math.min(i * 0.03, 0.3),
                  duration: 0.2
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(DmBubble, { msg, isOwn })
              },
              msg.id.toString()
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-card/40 shrink-0 px-4 py-3 flex gap-2 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: text,
          onChange: (e) => setText(e.target.value),
          onKeyDown: handleKeyDown,
          placeholder: language === "pl" ? "Wpisz prywatną wiadomość…" : "Type a private message…",
          rows: 2,
          disabled: sendDm.isPending || !otherUser,
          className: "flex-1 font-mono text-xs rounded-none bg-muted/30 border-border focus:border-primary resize-none min-h-0",
          "data-ocid": "dm-message-input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSend,
          disabled: !text.trim() || sendDm.isPending || !otherUser,
          size: "sm",
          className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-xs h-16 px-3 self-stretch flex items-center justify-center",
          "data-ocid": "dm-send-button",
          "aria-label": "Wyślij",
          children: sendDm.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 })
        }
      )
    ] })
  ] });
}
function ThreadList({
  threads,
  isLoading,
  onSelectThread,
  language
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 p-4 animate-pulse", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 bg-muted/30" }, i)) });
  }
  if (threads.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center flex-1 py-16 gap-3",
        "data-ocid": "dm-threads-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: language === "pl" ? "Brak rozmów prywatnych" : "No private conversations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground/60 text-center px-8", children: language === "pl" ? "Możesz rozpocząć rozmowę z zakładki Zasoby" : "Start a conversation from the Resources tab" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 min-h-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 border-b border-border bg-card/30 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground", children: [
      language === "pl" ? "Rozmowy" : "Conversations",
      " (",
      threads.length,
      ")"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex-1 min-h-0 overflow-y-scroll",
        style: { WebkitOverflowScrolling: "touch" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "dm-threads-list", children: threads.map((thread, idx) => {
          const principalText = thread.otherUser.toText();
          const unread = Number(thread.unreadCount);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              initial: { opacity: 0, x: -8 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: idx * 0.05, duration: 0.2 },
              className: "w-full text-left px-4 py-3 border-b border-border hover:bg-muted/20 transition-smooth flex items-center gap-3 group",
              onClick: () => onSelectThread(principalText),
              "data-ocid": `dm-thread-item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 flex items-center justify-center bg-muted/40 border border-border font-mono text-[10px] text-muted-foreground group-hover:border-primary group-hover:text-primary transition-smooth shrink-0", children: getInitial(principalText) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-foreground truncate font-semibold", children: shortenPrincipal(principalText) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground shrink-0", children: formatTimestampDate(thread.lastTimestamp) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground truncate", children: thread.lastMessage || "…" }),
                    unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 min-w-[18px] h-[18px] flex items-center justify-center bg-destructive text-destructive-foreground font-mono text-[9px] font-bold px-1 rounded-none", children: unread > 99 ? "99+" : unread })
                  ] })
                ] })
              ]
            },
            principalText
          );
        }) })
      }
    )
  ] });
}
function PrivatePanel({
  myPrincipalText,
  language,
  initialThread
}) {
  const [selectedThread, setSelectedThread] = reactExports.useState(
    initialThread ?? null
  );
  const { data: threads = [], isLoading } = useGetMyThreads();
  const handleSelectThread = (principalText) => {
    setSelectedThread(principalText);
  };
  const handleBack = () => {
    setSelectedThread(null);
  };
  if (selectedThread) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      ThreadView,
      {
        otherUserPrincipal: selectedThread,
        myPrincipalText,
        onBack: handleBack,
        language
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    ThreadList,
    {
      threads,
      isLoading,
      onSelectThread: handleSelectThread,
      language
    }
  );
}
function MessagingPage() {
  const { t, language } = useTranslation();
  const { user } = useUser();
  const { actor, isFetching } = useActor(createActor);
  const { data: isNewAccountRaw } = useIsNewAccount();
  const isNewAccount = isNewAccountRaw ?? false;
  const searchParams = new URLSearchParams(window.location.search);
  const urlTab = searchParams.get("tab");
  const urlThread = searchParams.get("thread");
  const initialTab = urlTab === "prywatne" ? "prywatne" : "ogolny";
  const { data: channels = [], isLoading: channelsLoading } = useQuery({
    queryKey: ["channels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listChannels();
    },
    enabled: !!actor && !isFetching
  });
  const { data: dmUnreadCount } = useGetUnreadDirectMessageCount();
  const dmUnread = dmUnreadCount ? Number(dmUnreadCount) : 0;
  const myPrincipalText = (user == null ? void 0 : user.principal) ?? "";
  const channelByTab = CHANNEL_TAB_CONFIG.reduce(
    (acc, tab) => {
      acc[tab.key] = channels.find((c) => getTabKey(c.name) === tab.key);
      return acc;
    },
    {}
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", "data-ocid": "messaging-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-4 py-2 bg-card/60 flex items-center justify-between shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 11, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-primary uppercase tracking-widest", children: t("encrypted_badge") }),
        isNewAccount && (user == null ? void 0 : user.username) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 ml-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/70", children: user.username }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "rounded-none bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] uppercase tracking-wider", children: "NOWE" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { size: 11, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: [
          "ICP ",
          language === "pl" ? "Połączony" : "Connected"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Tabs,
      {
        defaultValue: initialTab,
        className: "flex flex-col flex-1 min-h-0 gap-0",
        "data-ocid": "messaging-tabs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsList,
            {
              className: "w-full rounded-none h-auto p-0 bg-card/80 border-b border-border justify-start gap-0 flex-wrap shrink-0",
              "data-ocid": "messaging-tabs-list",
              children: [
                CHANNEL_TAB_CONFIG.map((tab) => {
                  const ch = channelByTab[tab.key];
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    TabsTrigger,
                    {
                      value: tab.key,
                      className: "relative flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-all duration-200 data-[state=active]:border-b-primary data-[state=active]:text-primary data-[state=active]:bg-primary/5 data-[state=active]:shadow-none hover:text-foreground hover:bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none",
                      "data-ocid": `tab-${tab.key}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 11, className: "inline-block mr-1.5 opacity-70" }),
                        tab.label,
                        ch && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 hidden sm:inline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelTypeBadge, { type: ch.channelType }) })
                      ]
                    },
                    tab.key
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "prywatne",
                    className: "relative flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-all duration-200 data-[state=active]:border-b-accent data-[state=active]:text-accent data-[state=active]:bg-accent/5 data-[state=active]:shadow-none hover:text-foreground hover:bg-muted/30 focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none",
                    "data-ocid": "tab-prywatne",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 11, className: "inline-block mr-1.5 opacity-70" }),
                      "Prywatne",
                      dmUnread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 min-w-[16px] h-4 inline-flex items-center justify-center bg-destructive text-destructive-foreground font-mono text-[9px] font-bold px-0.5 rounded-none", children: dmUnread > 99 ? "99+" : dmUnread })
                    ]
                  }
                )
              ]
            }
          ),
          CHANNEL_TAB_CONFIG.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsContent,
            {
              value: tab.key,
              className: "flex flex-col flex-1 min-h-0 m-0 data-[state=inactive]:hidden",
              "data-ocid": `tab-content-${tab.key}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChannelChat,
                {
                  channel: channelByTab[tab.key],
                  channelsLoading,
                  actor,
                  isFetching,
                  myPrincipalText,
                  language,
                  t
                }
              )
            },
            tab.key
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsContent,
            {
              value: "prywatne",
              className: "flex flex-col flex-1 min-h-0 m-0 data-[state=inactive]:hidden",
              "data-ocid": "tab-content-prywatne",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                PrivatePanel,
                {
                  myPrincipalText,
                  language,
                  initialThread: urlThread ?? void 0
                }
              )
            }
          )
        ]
      }
    )
  ] });
}
export {
  MessagingPage as default
};
