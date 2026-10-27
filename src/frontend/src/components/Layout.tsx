// Defender Platform — Version 12 Layout — Build 2026-04-22
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import { Link, useLocation } from "@tanstack/react-router";
import {
  FileText,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  Menu,
  MessageSquare,
  Package,
  Radio,
  Shield,
  ShieldAlert,
  User,
  X,
} from "lucide-react";
import { type ReactNode, useState } from "react";

type CrisisLevel = "CRITICAL" | "ALERT" | "STABLE";

const CURRENT_CRISIS_LEVEL: CrisisLevel = "CRITICAL";
const ACTIVE_ALERTS = 7;

const crisisConfig: Record<
  CrisisLevel,
  {
    labelKey: "status_critical" | "status_alert" | "status_stable";
    className: string;
  }
> = {
  CRITICAL: {
    labelKey: "status_critical",
    className: "bg-destructive text-destructive-foreground alert-pulse",
  },
  ALERT: { labelKey: "status_alert", className: "bg-chart-3 text-foreground" },
  STABLE: {
    labelKey: "status_stable",
    className: "bg-primary text-primary-foreground",
  },
};

function NavLink({
  to,
  icon: Icon,
  label,
  activePathname,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  activePathname: string;
}) {
  const isActive =
    activePathname === to || (to !== "/" && activePathname.startsWith(to));

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2.5 text-sm font-mono uppercase tracking-wider transition-smooth border-l-2 ${
        isActive
          ? "border-l-primary text-primary bg-primary/10"
          : "border-l-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"
      }`}
      data-ocid={`nav-${to.replace("/", "") || "home"}`}
    >
      <Icon size={16} strokeWidth={1.5} />
      <span>{label}</span>
    </Link>
  );
}

function MobileTabLink({
  to,
  icon: Icon,
  label,
  activePathname,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  activePathname: string;
}) {
  const isActive =
    activePathname === to || (to !== "/" && activePathname.startsWith(to));
  return (
    <Link
      to={to}
      className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-mono uppercase tracking-wider transition-smooth ${
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground"
      }`}
      data-ocid={`mobile-nav-${to.replace("/", "")}`}
    >
      <Icon size={18} strokeWidth={1.5} />
      <span>{label.slice(0, 4)}</span>
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const crisis = crisisConfig[CURRENT_CRISIS_LEVEL];

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: t("nav_dashboard") },
    { to: "/messaging", icon: MessageSquare, label: t("nav_messaging") },
    { to: "/resources", icon: Package, label: t("nav_resources") },
    { to: "/info", icon: FileText, label: t("nav_info") },
    {
      to: "/map",
      icon: MapIcon,
      label: language === "pl" ? "Mapa Sytuacyjna" : "Situation Map",
    },
    { to: "/civil-defence", icon: ShieldAlert, label: t("nav_civil_defence") },
    { to: "/profile", icon: User, label: t("nav_profile") },
  ];

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Header */}
      <header className="bg-card border-b border-border flex items-center justify-between px-4 h-14 shrink-0 z-50">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="md:hidden text-muted-foreground hover:text-foreground p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <Shield size={22} className="text-accent" strokeWidth={2} />
            <span className="font-display font-bold text-lg tracking-widest text-foreground uppercase">
              DEFENDER
            </span>
          </Link>
          <span className="hidden sm:block text-muted-foreground text-xs font-mono ml-2 border-l border-border pl-2">
            Crisis Management Platform
          </span>
        </div>

        {/* Center: Crisis Status */}
        <div className="flex items-center gap-2">
          <Radio size={14} className="text-muted-foreground" />
          <Badge
            className={`font-mono text-xs tracking-widest px-2 py-0.5 rounded-none ${crisis.className}`}
          >
            {t(crisis.labelKey)}
          </Badge>
          {CURRENT_CRISIS_LEVEL === "CRITICAL" && (
            <Badge
              className="font-mono text-xs bg-destructive/20 text-accent border border-destructive/40 rounded-none alert-pulse"
              data-ocid="header-alert-count"
            >
              {ACTIVE_ALERTS} ALERTS
            </Badge>
          )}
        </div>

        {/* Right: Lang + User */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="font-mono text-xs text-muted-foreground hover:text-foreground border border-border px-2 py-1 transition-smooth"
            data-ocid="lang-toggle"
            aria-label="Toggle language"
          >
            {language.toUpperCase()}
          </button>
          {user && (
            <>
              <div className="hidden sm:flex items-center gap-2 px-2 py-1 border border-border">
                <User size={12} className="text-muted-foreground" />
                <span className="font-mono text-xs text-muted-foreground truncate max-w-[100px]">
                  {user.username}
                </span>
                <span className="text-xs font-mono text-primary border-l border-border pl-2">
                  {user.reputationScore}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 p-1.5"
                aria-label={t("logout")}
                data-ocid="logout-button"
              >
                <LogOut size={14} />
              </Button>
            </>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — desktop */}
        <aside className="hidden md:flex flex-col w-52 bg-sidebar border-r border-border shrink-0 py-2">
          <nav className="flex-1 space-y-0.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                {...item}
                activePathname={location.pathname}
              />
            ))}
          </nav>
          <div className="border-t border-border pt-2 mt-2">
            <div className="px-4 py-2 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
              {t("footer_version")}
            </div>
          </div>
        </aside>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-background/95 flex flex-col pt-14">
            <nav className="flex flex-col py-4 space-y-0.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  {...item}
                  activePathname={location.pathname}
                />
              ))}
            </nav>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-hidden bg-background flex flex-col">
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="md:hidden flex border-t border-border bg-card shrink-0 z-30">
        {navItems.map(({ to, icon, label }) => (
          <MobileTabLink
            key={to}
            to={to}
            icon={icon}
            label={label}
            activePathname={location.pathname}
          />
        ))}
      </nav>

      {/* Footer */}
      <footer className="hidden md:flex items-center justify-between px-4 h-8 bg-muted/40 border-t border-border shrink-0">
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
          {t("footer_version")}
        </span>
        <span className="text-[10px] font-mono text-muted-foreground">
          {`© ${new Date().getFullYear()}. `}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-smooth"
          >
            {t("footer_built")}
          </a>
        </span>
      </footer>
    </div>
  );
}
