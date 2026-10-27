// Defender Platform — Version 12 — Build 2026-04-22
import { Layout } from "@/components/Layout";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { UserProvider } from "@/contexts/UserContext";
import { useAuth } from "@/hooks/useAuth";
import LoginPage from "@/pages/LoginPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const MessagingPage = lazy(() => import("@/pages/MessagingPage"));
const ResourcesPage = lazy(() => import("@/pages/ResourcesPage"));
const InfoPage = lazy(() => import("@/pages/InfoPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const SituationMapPage = lazy(() => import("@/pages/SituationMapPage"));
const CivilDefencePage = lazy(() => import("@/pages/CivilDefencePage"));

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Loading...
        </span>
      </div>
    </div>
  );
}

function AuthGuard() {
  const { isAuthenticated, loginStatus } = useAuth();
  // Show loader while initializing (loading stored identity) or while II popup is open
  if (loginStatus === "initializing" || loginStatus === "logging-in") {
    return <PageLoader />;
  }
  // Redirect to login only when we know for sure the user is not authenticated
  if (loginStatus !== "success" && loginStatus !== "idle") {
    throw redirect({ to: "/" });
  }
  if (!isAuthenticated) {
    throw redirect({ to: "/" });
  }
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <UserProvider>
      <LanguageProvider>
        <Outlet />
      </LanguageProvider>
    </UserProvider>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LoginPage,
});

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: AuthGuard,
});

const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const messagingRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/messaging",
  component: MessagingPage,
});

const resourcesRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/resources",
  component: ResourcesPage,
});

const infoRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/info",
  component: InfoPage,
});

const profileRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/profile",
  component: ProfilePage,
});

const mapRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/map",
  component: SituationMapPage,
});

const civilDefenceRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/civil-defence",
  component: CivilDefencePage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  protectedRoute.addChildren([
    dashboardRoute,
    messagingRoute,
    resourcesRoute,
    infoRoute,
    profileRoute,
    mapRoute,
    civilDefenceRoute,
  ]),
]);

const router = createRouter({
  routeTree,
  defaultNotFoundComponent: () => (
    <div className="flex-1 flex items-center justify-center bg-background">
      <div className="text-center space-y-3">
        <div className="font-mono text-accent text-4xl font-bold">404</div>
        <div className="font-mono text-muted-foreground text-sm">
          Route not found
        </div>
      </div>
    </div>
  ),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
