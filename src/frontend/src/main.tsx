import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

BigInt.prototype.toJSON = function () {
  return this.toString();
};

declare global {
  interface BigInt {
    toJSON(): string;
  }
}

const queryClient = new QueryClient();

// Use II_URL injected by vite-plugin-environment, fall back to production Internet Identity
const II_URL: string =
  (import.meta.env.II_URL as string | undefined) ??
  "https://identity.internetcomputer.org/";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <InternetIdentityProvider
      createOptions={{
        idleOptions: {
          disableDefaultIdleCallback: true,
          disableIdle: true,
        },
      }}
    >
      <App />
    </InternetIdentityProvider>
  </QueryClientProvider>,
);

// Expose II_URL for debugging (non-blocking)
console.debug("[Defender] II_URL:", II_URL);
