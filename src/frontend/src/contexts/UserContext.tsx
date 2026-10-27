// Defender Platform — Version 17 — Build 2026-04-23
import { type ReactNode, createContext, useContext, useState } from "react";

export type UserTier = "CIVILIAN" | "VOLUNTEER" | "COORDINATOR" | "COMMANDER";

export interface UserProfile {
  principal: string;
  username: string;
  reputationScore: number;
  tier: UserTier;
  joinedAt: number;
}

interface UserContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  isLoading: boolean;
  setIsLoading: (v: boolean) => void;
  /** Cached result of isNewAccount() backend call */
  isNewAccount: boolean;
  setIsNewAccount: (v: boolean) => void;
}

const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  isLoading: false,
  setIsLoading: () => {},
  isNewAccount: false,
  setIsNewAccount: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isNewAccount, setIsNewAccount] = useState(false);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        isLoading,
        setIsLoading,
        isNewAccount,
        setIsNewAccount,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
