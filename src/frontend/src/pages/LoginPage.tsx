// Defender Platform — Version 12: Login with Internet Identity — Build 2026-04-22
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import { useNavigate } from "@tanstack/react-router";
import { AlertTriangle, Globe, Loader2, Lock, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const featureItems = [
  { icon: Lock, pl: "Szyfrowanie end-to-end", en: "End-to-end encryption" },
  { icon: Globe, pl: "Koordynacja zasobów", en: "Resource coordination" },
  { icon: AlertTriangle, pl: "Weryfikowane alerty", en: "Verified alerts" },
];

export default function LoginPage() {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const {
    isAuthenticated,
    login,
    loginStatus,
    isLoginDisabled,
    hasLoginError,
  } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  const isLoggingIn = loginStatus === "logging-in";

  function getButtonLabel() {
    if (isLoggingIn) return t("loading");
    return t("login_button");
  }

  return (
    <div
      className="min-h-screen bg-background flex flex-col relative overflow-hidden"
      data-ocid="login-page"
    >
      {/* Tactical grid background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.96 0.01 265) 1px, transparent 1px), linear-gradient(90deg, oklch(0.96 0.01 265) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.96 0.01 265) 2px, oklch(0.96 0.01 265) 4px)",
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex justify-between items-center px-6 py-3 border-b border-border bg-card/80">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent alert-pulse" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            {"DEFENDER // SECURE CHANNEL ACTIVE"}
          </span>
        </div>
        <button
          type="button"
          onClick={toggleLanguage}
          className="font-mono text-xs text-muted-foreground hover:text-foreground border border-border px-2 py-1 transition-smooth"
          data-ocid="login-lang-toggle"
        >
          {language.toUpperCase()}
        </button>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-8 w-full max-w-md"
        >
          {/* Logo block */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full scale-150" />
              <Shield
                size={72}
                className="text-accent relative z-10"
                strokeWidth={1.5}
              />
            </div>
            <div className="text-center">
              <h1 className="font-display font-bold text-5xl tracking-[0.25em] text-foreground uppercase">
                {t("login_title")}
              </h1>
              <p className="font-mono text-sm text-muted-foreground uppercase tracking-widest mt-1">
                {t("login_subtitle")}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
              SECURE LOGIN
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Tagline */}
          <p className="text-center text-sm text-muted-foreground font-body leading-relaxed max-w-xs">
            {t("login_tagline")}
          </p>

          {/* Feature list */}
          <div className="w-full space-y-2">
            {featureItems.map(({ icon: Icon, pl, en }, idx) => (
              <motion.div
                key={`${pl}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="flex items-center gap-3 px-3 py-2 border border-border bg-card/50"
              >
                <Icon
                  size={14}
                  className="text-primary shrink-0"
                  strokeWidth={1.5}
                />
                <span className="font-mono text-xs text-muted-foreground">
                  {language === "pl" ? pl : en}
                </span>
                <div className="ml-auto">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Error message */}
          {hasLoginError && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex items-center gap-2 px-3 py-2 border border-destructive/50 bg-destructive/10"
              data-ocid="login-error"
            >
              <AlertTriangle
                size={14}
                className="text-destructive shrink-0"
                strokeWidth={1.5}
              />
              <span className="font-mono text-xs text-destructive">
                {language === "pl"
                  ? "Logowanie nie powiodło się. Spróbuj ponownie."
                  : "Login failed. Please try again."}
              </span>
            </motion.div>
          )}

          {/* Login button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="w-full"
          >
            <Button
              onClick={login}
              disabled={isLoginDisabled}
              className="w-full h-12 font-mono text-sm tracking-widest uppercase rounded-none bg-primary text-primary-foreground hover:bg-primary/90 border border-primary/60 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              data-ocid="login-button"
            >
              {isLoggingIn ? (
                <Loader2 size={16} className="mr-2 animate-spin" />
              ) : (
                <Shield size={16} className="mr-2" />
              )}
              {getButtonLabel()}
            </Button>
          </motion.div>

          {/* Security notice */}
          <div className="flex items-center gap-2">
            <Lock size={12} className="text-muted-foreground" />
            <span className="font-mono text-[10px] text-muted-foreground">
              {t("login_secure")}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom status bar */}
      <div className="relative z-10 border-t border-border bg-card/80 px-6 py-2 flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground">
          {"ICP // DECENTRALIZED // CENSORSHIP-RESISTANT"}
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">
          {t("footer_version")}
        </span>
      </div>
    </div>
  );
}
