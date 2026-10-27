// Defender Platform — Version 12 — Build 2026-04-22
import { useUser } from "@/contexts/UserContext";
import type { UserProfile } from "@/contexts/UserContext";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useEffect } from "react";

export function useAuth() {
  const { identity, loginStatus, isLoggingIn, isLoginError, login, clear } =
    useInternetIdentity();
  const { user, setUser, setIsLoading } = useUser();

  // Authenticated if login just succeeded OR if a stored identity was loaded on mount (status = "idle" + identity set)
  const isAuthenticated =
    (loginStatus === "success" || (loginStatus === "idle" && !!identity)) &&
    !!identity;

  useEffect(() => {
    if (isAuthenticated && identity && !user) {
      setIsLoading(true);
      const principalText = identity.getPrincipal().toText();
      const bootstrapUser: UserProfile = {
        principal: principalText,
        username: `OPR-${principalText.slice(0, 6).toUpperCase()}`,
        reputationScore: 100,
        tier: "VOLUNTEER",
        joinedAt: Date.now(),
      };
      setUser(bootstrapUser);
      setIsLoading(false);
    }

    // Only clear user when truly logged out (idle with no identity)
    if (loginStatus === "idle" && !identity) {
      setUser(null);
    }
  }, [isAuthenticated, identity, loginStatus, user, setUser, setIsLoading]);

  const logout = () => {
    clear();
    setUser(null);
  };

  // Button is only disabled while the II popup is open (logging-in)
  const isLoginDisabled = isLoggingIn;

  return {
    user,
    identity,
    isAuthenticated,
    loginStatus,
    isLoginDisabled,
    hasLoginError: isLoginError,
    initTimedOut: false,
    login,
    logout,
  };
}
