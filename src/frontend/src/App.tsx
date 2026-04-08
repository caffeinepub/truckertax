import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { LoadingPage } from "./components/LoadingSpinner";
import { useAuth } from "./hooks/useAuth";

// Lazy page imports
import { Suspense, lazy } from "react";

const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
const ExpensesPage = lazy(() =>
  import("./pages/ExpensesPage").then((m) => ({ default: m.ExpensesPage })),
);
const AddExpensePage = lazy(() =>
  import("./pages/AddExpensePage").then((m) => ({ default: m.AddExpensePage })),
);
const TaxSummaryPage = lazy(() =>
  import("./pages/TaxSummaryPage").then((m) => ({ default: m.TaxSummaryPage })),
);
const LoginPage = lazy(() =>
  import("./pages/LoginPage").then((m) => ({ default: m.LoginPage })),
);

// Auth guard wrapper
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <LoadingPage />;
  if (!isAuthenticated) return <Navigate to="/login" />;
  return <>{children}</>;
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<LoadingPage />}>
      <Outlet />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => <LoginPage />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <AuthGuard>
      <DashboardPage />
    </AuthGuard>
  ),
});

const expensesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/expenses",
  component: () => (
    <AuthGuard>
      <ExpensesPage />
    </AuthGuard>
  ),
});

const addExpenseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/add-expense",
  component: () => (
    <AuthGuard>
      <AddExpensePage />
    </AuthGuard>
  ),
});

const taxSummaryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tax-summary",
  component: () => (
    <AuthGuard>
      <TaxSummaryPage />
    </AuthGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  dashboardRoute,
  expensesRoute,
  addExpenseRoute,
  taxSummaryRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
