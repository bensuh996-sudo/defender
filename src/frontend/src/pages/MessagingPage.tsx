// Defender Platform — Version 17: Messaging — temporal lock + NOWE badge — Build 2026-04-23
import type { Channel, ChannelId, MessagePublic } from "@/backend";
import { createActor } from "@/backend";
import type { DirectMessagePublic, ThreadSummary } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@/contexts/UserContext";
import {
  useGetDirectThreadMessages,
  useGetMyThreads,
  useGetUnreadDirectMessageCount,
  useIsNewAccount,
  useMarkDirectMessageRead,
  useSendDirectMessage,
} from "@/hooks/useQueries";
import { type TranslationKey, useTranslation } from "@/hooks/useTranslation";
import { useActor } from "@caffeineai/core-infrastructure";
import { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  Clock,
  Hash,
  Lock,
  MessageSquare,
  Send,
  Shield,
  User,
  Wifi,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── helpers ─────────────────────────────────────────────────────────────────

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatTimestampDate(ts: bigint): string {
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

function shortenPrincipal(p: string): string {
  if (p.length <= 12) return p;
  return `${p.slice(0, 6)}…${p.slice(-4)}`;
}

function getInitial(p: string): string {
  return p.slice(0, 2).toUpperCase();
}

function simulateTranslation(content: string): string {
  return `[AI] Tłum.: ${content}`;
}

/**
 * Maps a backend channel name to one of the three tab keys.
 * Backend names: "Ogólny / General", "Logistyka / Logistics", "Wsparcie Medyczne / Medical Support"
 */
function getTabKey(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("logistyk") || lower.includes("logistics"))
    return "logistyka";
  if (
    lower.includes("wsparcie") ||
    lower.includes("medical") ||
    lower.includes("medyczne") ||
    lower.includes("medyczny")
  )
    return "medical";
  // "ogólny", "general", or anything else → ogolny
  return "ogolny";
}

const CHANNEL_TAB_CONFIG = [
  { key: "ogolny", label: "Ogólny", icon: Hash },
  { key: "logistyka", label: "Logistyka", icon: Hash },
  { key: "medical", label: "Wsparcie medyczne", icon: Hash },
] as const;

type ChannelTabKey = "ogolny" | "logistyka" | "medical";
type TabKey = ChannelTabKey | "prywatne";

// ── sub-components ───────────────────────────────────────────────────────────

function ChannelTypeBadge({ type }: { type: string }) {
  const isRestricted = type === "restricted";
  return (
    <Badge
      className={`font-mono text-[9px] px-1 py-0 rounded-none tracking-widest h-4 ${
        isRestricted
          ? "bg-accent/20 text-accent border border-accent/40"
          : "bg-primary/20 text-primary border border-primary/40"
      }`}
    >
      {isRestricted ? "RESTRICT" : "PUBLIC"}
    </Badge>
  );
}

interface MessageBubbleProps {
  msg: MessagePublic;
  isOwn: boolean;
  aiTranslation: boolean;
}

function MessageBubble({ msg, isOwn, aiTranslation }: MessageBubbleProps) {
  const senderText = shortenPrincipal(msg.senderId.toText());
  const initial = getInitial(msg.senderId.toText());

  return (
    <div
      className={`flex gap-2.5 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
      data-ocid={`message-${msg.id}`}
    >
      <div
        className={`w-7 h-7 shrink-0 flex items-center justify-center font-mono text-[10px] font-bold border ${
          isOwn
            ? "bg-primary/20 border-primary/50 text-primary"
            : "bg-muted/50 border-border text-muted-foreground"
        }`}
      >
        {initial}
      </div>

      <div
        className={`flex flex-col gap-1 max-w-sm ${isOwn ? "items-end" : "items-start"}`}
      >
        <div
          className={`flex items-center gap-2 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
        >
          <span className="font-mono text-[10px] text-muted-foreground">
            {senderText}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
            <Clock size={9} />
            {formatTimestamp(msg.timestamp)}
          </span>
          {msg.isModerated && (
            <Badge className="bg-destructive/20 text-accent border border-destructive/40 rounded-none font-mono text-[9px] px-1 h-4 flex items-center gap-0.5">
              <AlertTriangle size={8} />
              MOD
            </Badge>
          )}
        </div>

        <div
          className={`px-3 py-2 border font-mono text-xs leading-relaxed break-words ${
            isOwn
              ? "bg-primary/10 border-primary/40 text-foreground"
              : "bg-card border-border text-foreground"
          }`}
        >
          {msg.content}
        </div>

        {aiTranslation && !isOwn && (
          <div className="flex items-start gap-1.5 px-2 py-1.5 bg-muted/40 border border-border/60 max-w-sm">
            <Bot size={10} className="text-primary mt-0.5 shrink-0" />
            <span className="font-mono text-[10px] text-muted-foreground leading-relaxed">
              {simulateTranslation(msg.content)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function MessageSkeleton() {
  return (
    <div className="space-y-4 p-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={`flex gap-2.5 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}
        >
          <div className="w-7 h-7 bg-muted/50 shrink-0" />
          <div className="space-y-1.5">
            <div className="w-20 h-2.5 bg-muted/50" />
            <div className="w-48 h-8 bg-muted/50" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── per-channel chat panel ───────────────────────────────────────────────────

interface ChannelChatProps {
  channel: Channel | undefined;
  channelsLoading: boolean;
  actor: ReturnType<typeof createActor> | null;
  isFetching: boolean;
  myPrincipalText: string;
  language: string;
  t: (key: TranslationKey) => string;
}

function ChannelChat({
  channel,
  channelsLoading,
  actor,
  isFetching,
  myPrincipalText,
  language,
  t,
}: ChannelChatProps) {
  const queryClient = useQueryClient();
  const [messageText, setMessageText] = useState("");
  const [aiTranslation, setAiTranslation] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  // Track if user has manually scrolled up — if so, don't auto-scroll
  const userScrolledUpRef = useRef(false);
  const channelId: ChannelId | null = channel?.id ?? null;

  const { data: messages = [], isLoading: messagesLoading } = useQuery<
    MessagePublic[]
  >({
    queryKey: ["messages", channelId?.toString()],
    queryFn: async () => {
      if (!actor || channelId === null) return [];
      return actor.getMessages(channelId, BigInt(0), BigInt(100));
    },
    enabled: !!actor && !isFetching && channelId !== null,
    refetchInterval: 5000,
  });

  // Detect manual scroll up
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    // If user scrolled more than 60px up, stop auto-scrolling
    userScrolledUpRef.current = distanceFromBottom > 60;
  }, []);

  const msgCount = messages.length;

  // Scroll to bottom on initial load or when new messages arrive (unless user scrolled up)
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message list changes
  useEffect(() => {
    if (userScrolledUpRef.current) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgCount]);

  // Reset scroll tracking when channel changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset on channel change
  useEffect(() => {
    userScrolledUpRef.current = false;
    // Scroll to bottom when switching channels
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
    }, 50);
  }, [channelId?.toString()]);

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!actor || channelId === null) throw new Error("No actor or channel");
      return actor.sendMessage(channelId, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["messages", channelId?.toString()],
      });
      setMessageText("");
      // After sending, always scroll to bottom
      userScrolledUpRef.current = false;
    },
  });

  const handleSend = useCallback(() => {
    const trimmed = messageText.trim();
    if (!trimmed || sendMutation.isPending) return;
    sendMutation.mutate(trimmed);
  }, [messageText, sendMutation]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Show skeleton while channels are still loading
  if (channelsLoading) {
    return <MessageSkeleton />;
  }

  // Channel not found — show a loading/waiting state instead of hard "unavailable"
  // This can happen transiently before channels load from backend
  if (!channel) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 py-16 gap-3">
        <div className="w-10 h-10 border border-border flex items-center justify-center">
          <Hash size={18} className="text-muted-foreground animate-pulse" />
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          {language === "pl" ? "Ładowanie kanału…" : "Loading channel…"}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Channel header strip */}
      <div className="border-b border-border px-4 py-2 flex items-center gap-3 bg-card/60 shrink-0">
        <Hash size={13} className="text-muted-foreground shrink-0" />
        <div className="flex flex-col min-w-0">
          <span className="font-mono text-xs font-bold text-foreground truncate">
            {channel.name}
          </span>
          {channel.description && (
            <span className="font-mono text-[10px] text-muted-foreground truncate">
              {channel.description}
            </span>
          )}
        </div>
        <ChannelTypeBadge type={channel.channelType} />
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <Shield size={12} className="text-primary" />
          <span className="hidden sm:block font-mono text-[10px] text-primary uppercase tracking-widest">
            {t("encrypted_badge")}
          </span>
        </div>
      </div>

      {/* Messages — scrollable container */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-scroll"
        style={{ WebkitOverflowScrolling: "touch" }}
        data-ocid="channel-messages-scroll"
      >
        {messagesLoading || (channelId !== null && !actor) ? (
          <MessageSkeleton />
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-full py-16 gap-3">
            <div className="w-10 h-10 border border-border flex items-center justify-center">
              <Lock size={18} className="text-muted-foreground" />
            </div>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              {language === "pl" ? "Brak wiadomości" : "No messages yet"}
            </p>
            <p className="font-mono text-[10px] text-muted-foreground/60">
              {language === "pl"
                ? "Wyślij pierwszą zaszyfrowaną wiadomość"
                : "Send the first encrypted message"}
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-4" data-ocid="messages-area">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => {
                const isOwn = msg.senderId.toText() === myPrincipalText;
                return (
                  <motion.div
                    key={msg.id.toString()}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(i * 0.03, 0.3),
                      duration: 0.2,
                    }}
                  >
                    <MessageBubble
                      msg={msg}
                      isOwn={isOwn}
                      aiTranslation={aiTranslation}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-border bg-card/40 shrink-0">
        <div
          className="px-4 pt-3 pb-1 flex items-center gap-3"
          data-ocid="ai-translation-toggle"
        >
          <Bot
            size={13}
            className={aiTranslation ? "text-primary" : "text-muted-foreground"}
          />
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            {language === "pl" ? "Tłumaczenie AI" : "AI Translation"}
          </span>
          <Switch
            checked={aiTranslation}
            onCheckedChange={setAiTranslation}
            className="data-[state=checked]:bg-primary scale-75"
            aria-label="Toggle AI translation"
          />
          {aiTranslation && (
            <motion.span
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-[10px] text-primary"
            >
              {language === "pl" ? "Aktywne — tryb demo" : "Active — demo mode"}
            </motion.span>
          )}
        </div>

        <div className="px-4 pb-3 flex gap-2 items-end">
          <Textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("message_placeholder")}
            rows={2}
            disabled={channelId === null || sendMutation.isPending}
            className="flex-1 font-mono text-xs rounded-none bg-muted/30 border-border focus:border-primary resize-none min-h-0"
            data-ocid={`message-input-${channel.id}`}
          />
          <Button
            onClick={handleSend}
            disabled={
              !messageText.trim() ||
              channelId === null ||
              sendMutation.isPending
            }
            size="sm"
            className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-xs h-16 px-3 self-stretch flex items-center justify-center"
            data-ocid={`send-message-btn-${channel.id}`}
            aria-label={t("send_message")}
          >
            {sendMutation.isPending ? (
              <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Direct Message Bubble ────────────────────────────────────────────────────

interface DmBubbleProps {
  msg: DirectMessagePublic;
  isOwn: boolean;
}

function DmBubble({ msg, isOwn }: DmBubbleProps) {
  const principal = msg.sender.toText();
  const initial = getInitial(msg.sender.toText());
  const senderText = shortenPrincipal(msg.sender.toText());

  return (
    <div
      className={`flex gap-2.5 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
      key={principal}
    >
      <div
        className={`w-7 h-7 shrink-0 flex items-center justify-center font-mono text-[10px] font-bold border ${
          isOwn
            ? "bg-primary/20 border-primary/50 text-primary"
            : "bg-muted/50 border-border text-muted-foreground"
        }`}
      >
        {initial}
      </div>
      <div
        className={`flex flex-col gap-1 max-w-sm ${isOwn ? "items-end" : "items-start"}`}
      >
        <div
          className={`flex items-center gap-2 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
        >
          <span className="font-mono text-[10px] text-muted-foreground">
            {isOwn ? "Ty" : senderText}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
            <Clock size={9} />
            {formatTimestamp(msg.timestamp)}
          </span>
        </div>
        <div
          className={`px-3 py-2 border font-mono text-xs leading-relaxed break-words ${
            isOwn
              ? "bg-primary/10 border-primary/40 text-foreground"
              : "bg-card border-border text-foreground"
          }`}
        >
          {msg.content}
        </div>
      </div>
    </div>
  );
}

// ── Thread view ───────────────────────────────────────────────────────────────

interface ThreadViewProps {
  otherUserPrincipal: string;
  myPrincipalText: string;
  onBack: () => void;
  language: string;
}

function ThreadView({
  otherUserPrincipal,
  myPrincipalText,
  onBack,
  language,
}: ThreadViewProps) {
  const [text, setText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const userScrolledUpRef = useRef(false);
  const queryClient = useQueryClient();

  const otherUser = (() => {
    try {
      return Principal.fromText(otherUserPrincipal);
    } catch {
      return null;
    }
  })();

  const { data: messages = [], isLoading } =
    useGetDirectThreadMessages(otherUser);
  const sendDm = useSendDirectMessage();
  const markRead = useMarkDirectMessageRead();

  const msgCount = messages.length;

  // Detect manual scroll up in DM thread
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    userScrolledUpRef.current = distanceFromBottom > 60;
  }, []);

  // Mark unread messages as read when thread is opened
  // biome-ignore lint/correctness/useExhaustiveDependencies: mark read when messages load
  useEffect(() => {
    if (!messages.length) return;
    for (const msg of messages) {
      if (!msg.isRead && msg.recipient.toText() === myPrincipalText) {
        markRead.mutate(msg.id);
      }
    }
  }, [msgCount]);

  // Scroll to bottom on new messages (unless user scrolled up)
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on new messages
  useEffect(() => {
    if (userScrolledUpRef.current) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgCount]);

  // Scroll to bottom when thread opens
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset scroll when thread changes
  useEffect(() => {
    userScrolledUpRef.current = false;
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
    }, 50);
  }, [otherUserPrincipal]);

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || sendDm.isPending || !otherUser) return;
    sendDm.mutate(
      { recipient: otherUser, content: trimmed },
      {
        onSuccess: () => {
          setText("");
          userScrolledUpRef.current = false;
          queryClient.invalidateQueries({
            queryKey: ["dmMessages", otherUserPrincipal],
          });
        },
      },
    );
  }, [text, sendDm, otherUser, otherUserPrincipal, queryClient]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Thread header */}
      <div className="border-b border-border px-3 py-2 flex items-center gap-3 bg-card/60 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="p-1 text-muted-foreground hover:text-foreground transition-smooth"
          aria-label="Wróć do listy"
          data-ocid="dm-back-button"
        >
          <ArrowLeft size={14} />
        </button>
        <div className="w-6 h-6 flex items-center justify-center bg-muted/40 border border-border font-mono text-[10px] text-muted-foreground">
          {getInitial(otherUserPrincipal)}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-mono text-xs font-bold text-foreground">
            {shortenPrincipal(otherUserPrincipal)}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">
            {language === "pl" ? "Wiadomość prywatna" : "Direct Message"}
          </span>
        </div>
        <div className="ml-auto flex items-center gap-1.5 shrink-0">
          <Lock size={11} className="text-primary" />
          <span className="font-mono text-[10px] text-primary uppercase tracking-widest hidden sm:block">
            Prywatne
          </span>
        </div>
      </div>

      {/* Messages — scrollable */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-scroll"
        style={{ WebkitOverflowScrolling: "touch" }}
        data-ocid="dm-messages-scroll"
      >
        {isLoading ? (
          <MessageSkeleton />
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-full py-16 gap-3">
            <div className="w-10 h-10 border border-border flex items-center justify-center">
              <MessageSquare size={18} className="text-muted-foreground" />
            </div>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              {language === "pl" ? "Brak wiadomości" : "No messages yet"}
            </p>
            <p className="font-mono text-[10px] text-muted-foreground/60">
              {language === "pl"
                ? "Wyślij pierwszą prywatną wiadomość"
                : "Send the first private message"}
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-4" data-ocid="dm-messages-area">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => {
                const isOwn = msg.sender.toText() === myPrincipalText;
                return (
                  <motion.div
                    key={msg.id.toString()}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(i * 0.03, 0.3),
                      duration: 0.2,
                    }}
                  >
                    <DmBubble msg={msg} isOwn={isOwn} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card/40 shrink-0 px-4 py-3 flex gap-2 items-end">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            language === "pl"
              ? "Wpisz prywatną wiadomość…"
              : "Type a private message…"
          }
          rows={2}
          disabled={sendDm.isPending || !otherUser}
          className="flex-1 font-mono text-xs rounded-none bg-muted/30 border-border focus:border-primary resize-none min-h-0"
          data-ocid="dm-message-input"
        />
        <Button
          onClick={handleSend}
          disabled={!text.trim() || sendDm.isPending || !otherUser}
          size="sm"
          className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-xs h-16 px-3 self-stretch flex items-center justify-center"
          data-ocid="dm-send-button"
          aria-label="Wyślij"
        >
          {sendDm.isPending ? (
            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send size={16} />
          )}
        </Button>
      </div>
    </div>
  );
}

// ── Thread list ───────────────────────────────────────────────────────────────

interface ThreadListProps {
  threads: ThreadSummary[];
  isLoading: boolean;
  onSelectThread: (principalText: string) => void;
  language: string;
}

function ThreadList({
  threads,
  isLoading,
  onSelectThread,
  language,
}: ThreadListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2 p-4 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-muted/30" />
        ))}
      </div>
    );
  }

  if (threads.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center flex-1 py-16 gap-3"
        data-ocid="dm-threads-empty-state"
      >
        <div className="w-10 h-10 border border-border flex items-center justify-center">
          <MessageSquare size={18} className="text-muted-foreground" />
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          {language === "pl"
            ? "Brak rozmów prywatnych"
            : "No private conversations"}
        </p>
        <p className="font-mono text-[10px] text-muted-foreground/60 text-center px-8">
          {language === "pl"
            ? "Możesz rozpocząć rozmowę z zakładki Zasoby"
            : "Start a conversation from the Resources tab"}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="px-4 py-2 border-b border-border bg-card/30 shrink-0">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {language === "pl" ? "Rozmowy" : "Conversations"} ({threads.length})
        </span>
      </div>
      <div
        className="flex-1 min-h-0 overflow-y-scroll"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div data-ocid="dm-threads-list">
          {threads.map((thread, idx) => {
            const principalText = thread.otherUser.toText();
            const unread = Number(thread.unreadCount);
            return (
              <motion.button
                key={principalText}
                type="button"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.2 }}
                className="w-full text-left px-4 py-3 border-b border-border hover:bg-muted/20 transition-smooth flex items-center gap-3 group"
                onClick={() => onSelectThread(principalText)}
                data-ocid={`dm-thread-item.${idx + 1}`}
              >
                <div className="w-8 h-8 flex items-center justify-center bg-muted/40 border border-border font-mono text-[10px] text-muted-foreground group-hover:border-primary group-hover:text-primary transition-smooth shrink-0">
                  {getInitial(principalText)}
                </div>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-foreground truncate font-semibold">
                      {shortenPrincipal(principalText)}
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground shrink-0">
                      {formatTimestampDate(thread.lastTimestamp)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-muted-foreground truncate">
                      {thread.lastMessage || "…"}
                    </span>
                    {unread > 0 && (
                      <span className="shrink-0 min-w-[18px] h-[18px] flex items-center justify-center bg-destructive text-destructive-foreground font-mono text-[9px] font-bold px-1 rounded-none">
                        {unread > 99 ? "99+" : unread}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Private Messages Panel ────────────────────────────────────────────────────

interface PrivatePanelProps {
  myPrincipalText: string;
  language: string;
  initialThread?: string;
}

function PrivatePanel({
  myPrincipalText,
  language,
  initialThread,
}: PrivatePanelProps) {
  const [selectedThread, setSelectedThread] = useState<string | null>(
    initialThread ?? null,
  );
  const { data: threads = [], isLoading } = useGetMyThreads();

  const handleSelectThread = (principalText: string) => {
    setSelectedThread(principalText);
  };

  const handleBack = () => {
    setSelectedThread(null);
  };

  if (selectedThread) {
    return (
      <ThreadView
        otherUserPrincipal={selectedThread}
        myPrincipalText={myPrincipalText}
        onBack={handleBack}
        language={language}
      />
    );
  }

  return (
    <ThreadList
      threads={threads}
      isLoading={isLoading}
      onSelectThread={handleSelectThread}
      language={language}
    />
  );
}

// ── main page ────────────────────────────────────────────────────────────────

export default function MessagingPage() {
  const { t, language } = useTranslation();
  const { user } = useUser();
  const { actor, isFetching } = useActor(createActor);
  const { data: isNewAccountRaw } = useIsNewAccount();
  const isNewAccount = isNewAccountRaw ?? false;

  // Read ?tab=prywatne&thread=<principal> from URL search params
  const searchParams = new URLSearchParams(window.location.search);
  const urlTab = searchParams.get("tab");
  const urlThread = searchParams.get("thread");

  const initialTab: TabKey = urlTab === "prywatne" ? "prywatne" : "ogolny";

  const { data: channels = [], isLoading: channelsLoading } = useQuery<
    Channel[]
  >({
    queryKey: ["channels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listChannels();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: dmUnreadCount } = useGetUnreadDirectMessageCount();
  const dmUnread = dmUnreadCount ? Number(dmUnreadCount) : 0;

  const myPrincipalText = user?.principal ?? "";

  // Build tab→channel map. While channels are empty (loading), keep undefined
  // but NEVER disable tabs — they should always be selectable.
  const channelByTab = CHANNEL_TAB_CONFIG.reduce(
    (acc, tab) => {
      acc[tab.key] = channels.find((c) => getTabKey(c.name) === tab.key);
      return acc;
    },
    {} as Record<ChannelTabKey, Channel | undefined>,
  );

  return (
    <div className="flex flex-col h-full" data-ocid="messaging-page">
      {/* ── Top status bar ───────────────────────────────────────────────── */}
      <div className="border-b border-border px-4 py-2 bg-card/60 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Lock size={11} className="text-primary" />
          <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
            {t("encrypted_badge")}
          </span>
          {isNewAccount && user?.username && (
            <div className="flex items-center gap-1.5 ml-2">
              <span className="font-mono text-[10px] text-foreground/70">
                {user.username}
              </span>
              <Badge className="rounded-none bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] uppercase tracking-wider">
                NOWE
              </Badge>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Wifi size={11} className="text-primary" />
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            ICP {language === "pl" ? "Połączony" : "Connected"}
          </span>
        </div>
      </div>

      {/* ── Tabs ─────────────────────────────────────────────────────────── */}
      <Tabs
        defaultValue={initialTab}
        className="flex flex-col flex-1 min-h-0 gap-0"
        data-ocid="messaging-tabs"
      >
        <TabsList
          className="w-full rounded-none h-auto p-0 bg-card/80 border-b border-border justify-start gap-0 flex-wrap shrink-0"
          data-ocid="messaging-tabs-list"
        >
          {CHANNEL_TAB_CONFIG.map((tab) => {
            const ch = channelByTab[tab.key];
            return (
              <TabsTrigger
                key={tab.key}
                value={tab.key}
                className={
                  "relative flex-none rounded-none border-0 border-b-2 border-transparent " +
                  "px-4 py-3 font-mono text-xs uppercase tracking-widest " +
                  "text-muted-foreground transition-all duration-200 " +
                  "data-[state=active]:border-b-primary data-[state=active]:text-primary " +
                  "data-[state=active]:bg-primary/5 data-[state=active]:shadow-none " +
                  "hover:text-foreground hover:bg-muted/30 " +
                  "focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
                }
                data-ocid={`tab-${tab.key}`}
              >
                <Hash size={11} className="inline-block mr-1.5 opacity-70" />
                {tab.label}
                {ch && (
                  <span className="ml-2 hidden sm:inline">
                    <ChannelTypeBadge type={ch.channelType} />
                  </span>
                )}
              </TabsTrigger>
            );
          })}

          {/* Private Messages tab — never disabled */}
          <TabsTrigger
            value="prywatne"
            className={
              "relative flex-none rounded-none border-0 border-b-2 border-transparent " +
              "px-4 py-3 font-mono text-xs uppercase tracking-widest " +
              "text-muted-foreground transition-all duration-200 " +
              "data-[state=active]:border-b-accent data-[state=active]:text-accent " +
              "data-[state=active]:bg-accent/5 data-[state=active]:shadow-none " +
              "hover:text-foreground hover:bg-muted/30 " +
              "focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none"
            }
            data-ocid="tab-prywatne"
          >
            <User size={11} className="inline-block mr-1.5 opacity-70" />
            Prywatne
            {dmUnread > 0 && (
              <span className="ml-1.5 min-w-[16px] h-4 inline-flex items-center justify-center bg-destructive text-destructive-foreground font-mono text-[9px] font-bold px-0.5 rounded-none">
                {dmUnread > 99 ? "99+" : dmUnread}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Channel tab content panels */}
        {CHANNEL_TAB_CONFIG.map((tab) => (
          <TabsContent
            key={tab.key}
            value={tab.key}
            className="flex flex-col flex-1 min-h-0 m-0 data-[state=inactive]:hidden"
            data-ocid={`tab-content-${tab.key}`}
          >
            <ChannelChat
              channel={channelByTab[tab.key]}
              channelsLoading={channelsLoading}
              actor={actor}
              isFetching={isFetching}
              myPrincipalText={myPrincipalText}
              language={language}
              t={t}
            />
          </TabsContent>
        ))}

        {/* Private messages tab content */}
        <TabsContent
          value="prywatne"
          className="flex flex-col flex-1 min-h-0 m-0 data-[state=inactive]:hidden"
          data-ocid="tab-content-prywatne"
        >
          <PrivatePanel
            myPrincipalText={myPrincipalText}
            language={language}
            initialThread={urlThread ?? undefined}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
